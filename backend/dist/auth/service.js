"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPermissionSet = buildPermissionSet;
exports.hasPermission = hasPermission;
exports.registerUser = registerUser;
exports.loginUser = loginUser;
const argon2_1 = __importDefault(require("argon2"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = __importDefault(require("../lib/prisma"));
const config_1 = require("../config");
function buildPermissionSet(roles) {
    return Array.from(new Set(roles.flatMap((entry) => entry.role.permissions.map((item) => item.permission.key))));
}
function hasPermission(grantedPermissions, permission) {
    return grantedPermissions.includes(permission);
}
async function registerUser(email, password) {
    const existing = await prisma_1.default.user.findUnique({ where: { email } });
    if (existing) {
        throw new Error('User already exists');
    }
    const passwordHash = await argon2_1.default.hash(password);
    const user = await prisma_1.default.user.create({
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
    const permissions = buildPermissionSet(user.roles);
    const accessToken = signToken({ sub: user.id, email: user.email, roles: user.roles.map((entry) => entry.role.name), permissions });
    const refreshToken = signToken({ sub: user.id, email: user.email, roles: user.roles.map((entry) => entry.role.name), permissions }, config_1.config.jwtRefreshTokenSecret, config_1.config.jwtRefreshTokenExpiresIn);
    return { user, accessToken, refreshToken };
}
async function loginUser(email, password) {
    const user = await prisma_1.default.user.findUnique({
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
    const passwordMatches = await argon2_1.default.verify(user.passwordHash, password);
    if (!passwordMatches) {
        throw new Error('Invalid credentials');
    }
    const permissions = buildPermissionSet(user.roles);
    const accessToken = signToken({ sub: user.id, email: user.email, roles: user.roles.map((entry) => entry.role.name), permissions });
    const refreshToken = signToken({ sub: user.id, email: user.email, roles: user.roles.map((entry) => entry.role.name), permissions }, config_1.config.jwtRefreshTokenSecret, config_1.config.jwtRefreshTokenExpiresIn);
    return { user, accessToken, refreshToken };
}
function signToken(payload, secret = config_1.config.jwtAccessTokenSecret, expiresIn = config_1.config.jwtAccessTokenExpiresIn) {
    return jsonwebtoken_1.default.sign(payload, secret, { expiresIn });
}
//# sourceMappingURL=service.js.map