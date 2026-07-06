import prisma from '../src/lib/prisma.js';

async function main() {
  const permissions = [
    { key: 'dataset.read', name: 'Read Datasets' },
    { key: 'dataset.write', name: 'Write Datasets' },
    { key: 'analysis.execute', name: 'Execute Analysis' },
    { key: 'forecast.execute', name: 'Execute Forecasts' },
    { key: 'insight.generate', name: 'Generate Insights' },
    { key: 'report.read', name: 'Read Reports' },
    { key: 'report.write', name: 'Write Reports' },
    { key: 'user.manage', name: 'Manage Users' },
    { key: 'role.manage', name: 'Manage Roles' },
  ];

  const roles = [
    { name: 'Admin', permissions: permissions.map((permission) => permission.key) },
    { name: 'Manager', permissions: ['dataset.read', 'report.read', 'report.write'] },
    { name: 'Analyst', permissions: ['dataset.read', 'dataset.write', 'analysis.execute', 'insight.generate'] },
    { name: 'Viewer', permissions: ['dataset.read', 'report.read'] },
    { name: 'Developer', permissions: ['dataset.read', 'dataset.write', 'analysis.execute', 'forecast.execute', 'insight.generate'] },
    { name: 'Guest', permissions: ['dataset.read'] },
  ];

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { key: permission.key },
      update: { name: permission.name },
      create: { key: permission.key, name: permission.name },
    });
  }

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: { name: role.name, description: `${role.name} role`, permissions: { create: role.permissions.map((key) => ({ permission: { connect: { key } } })) } },
    });
  }
}

main()
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
