import { createHash, randomBytes } from 'crypto';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import prisma from '../lib/prisma';

export interface AuthTokenPayload {
  sub: string;
  email: string;
  roles: string[];
  permissions: string[];
}

export interface UserWithRolesAndPermissions {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  roles: Array<{
    role: {
      name: string;
      permissions: Array<{ permission: { key: string } }>;
    };
  }>;
}

interface AuthContext {
  ipAddress?: string | null;
  userAgent?: string | null;
}

function signToken(payload: AuthTokenPayload, secret = config.jwtAccessTokenSecret, expiresIn = config.jwtAccessTokenExpiresIn): string {
  return jwt.sign(payload, secret, { expiresIn });
}

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function createRefreshTokenValue(): string {
  return randomBytes(32).toString('hex');
}

async function issueTokens(user: UserWithRolesAndPermissions, context: AuthContext = {}): Promise<{ accessToken: string; refreshToken: string }> {
  const permissions = buildPermissionSet(user.roles);
  const accessToken = signToken({
    sub: user.id,
    email: user.email,
    roles: user.roles.map((entry) => entry.role.name),
    permissions,
  });

  const refreshTokenValue = createRefreshTokenValue();
  const refreshTokenHash = hashToken(refreshTokenValue);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);

  const session = await prisma.session.create({
    data: {
      userId: user.id,
      ipAddress: context.ipAddress ?? null,
      userAgent: context.userAgent ?? null,
      expiresAt,
    },
  });

  await prisma.refreshToken.create({
    data: {
      token: refreshTokenHash,
      userId: user.id,
      sessionId: session.id,
      expiresAt,
      revoked: false,
    },
  });

  return { accessToken, refreshToken: refreshTokenValue };
}

export function buildPermissionSet(roles: UserWithRolesAndPermissions['roles']): string[] {
  return Array.from(new Set(roles.flatMap((entry) => entry.role.permissions.map((item) => item.permission.key))));
}

export function hasPermission(grantedPermissions: string[], permission: string): boolean {
  return grantedPermissions.includes(permission);
}

export async function registerUser(email: string, password: string, context: AuthContext = {}): Promise<{ user: UserWithRolesAndPermissions; accessToken: string; refreshToken: string }> {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error('User already exists');
  }

  const passwordHash = await argon2.hash(password);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      roles: {
        create: [{ role: { connect: { name: 'Viewer' } } }],
      },
    },
    include: {
      roles: {
        include: {
          role: {
            include: {
              permissions: {
                include: { permission: true },
              },
            },
          },
        },
      },
    },
  });

  const tokens = await issueTokens(user, context);

  return { user, ...tokens };
}

export async function loginUser(email: string, password: string, context: AuthContext = {}): Promise<{ user: UserWithRolesAndPermissions; accessToken: string; refreshToken: string }> {
  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      roles: {
        include: {
          role: {
            include: {
              permissions: {
                include: { permission: true },
              },
            },
          },
        },
      },
    },
  });

  if (!user) {
    throw new Error('Invalid credentials');
  }

  const passwordMatches = await argon2.verify(user.passwordHash, password);
  if (!passwordMatches) {
    throw new Error('Invalid credentials');
  }

  const tokens = await issueTokens(user, context);

  return { user, ...tokens };
}

export async function refreshAccessToken(refreshToken: string, context: AuthContext = {}): Promise<{ accessToken: string; refreshToken: string }> {
  const refreshTokenHash = hashToken(refreshToken);
  const existingToken = await prisma.refreshToken.findFirst({
    where: {
      token: refreshTokenHash,
      revoked: false,
      expiresAt: {
        gt: new Date(),
      },
    },
    include: {
      session: true,
      user: {
        include: {
          roles: {
            include: {
              role: {
                include: {
                  permissions: {
                    include: { permission: true },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!existingToken || !existingToken.session || !existingToken.user) {
    throw new Error('Invalid refresh token');
  }

  if (!existingToken.session.isActive || existingToken.session.revoked) {
    throw new Error('Refresh token has been revoked');
  }

  await prisma.refreshToken.update({
    where: { id: existingToken.id },
    data: {
      revoked: true,
    },
  });

  await prisma.session.update({
    where: { id: existingToken.session.id },
    data: {
      revoked: true,
      isActive: false,
    },
  });

  const tokens = await issueTokens(existingToken.user, context);
  return tokens;
}

export async function logoutUser(refreshToken: string): Promise<void> {
  const refreshTokenHash = hashToken(refreshToken);
  const existingToken = await prisma.refreshToken.findFirst({
    where: {
      token: refreshTokenHash,
    },
    include: { session: true },
  });

  if (!existingToken?.session) {
    return;
  }

  await prisma.refreshToken.update({
    where: { id: existingToken.id },
    data: {
      revoked: true,
    },
  });

  await prisma.session.update({
    where: { id: existingToken.session.id },
    data: {
      revoked: true,
      isActive: false,
    },
  });
}

export async function logoutAllDevices(userId: string): Promise<void> {
  const sessions = await prisma.session.findMany({
    where: {
      userId,
      isActive: true,
    },
  });

  for (const session of sessions) {
    await prisma.session.update({
      where: { id: session.id },
      data: {
        revoked: true,
        isActive: false,
      },
    });
  }

  await prisma.refreshToken.updateMany({
    where: {
      userId,
      revoked: false,
    },
    data: {
      revoked: true,
    },
  });
}
