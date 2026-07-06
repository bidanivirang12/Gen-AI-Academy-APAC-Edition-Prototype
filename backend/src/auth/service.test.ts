import { describe, expect, it } from 'vitest';
import { buildPermissionSet, hasPermission } from './service';

describe('auth permission helpers', () => {
  it('collects permissions from assigned roles', () => {
    const permissions = buildPermissionSet([
      {
        role: {
          name: 'Viewer',
          permissions: [{ permission: { key: 'dataset.read' } }],
        },
      },
      {
        role: {
          name: 'Analyst',
          permissions: [{ permission: { key: 'analysis.execute' } }],
        },
      },
    ] as Array<{ role: { name: string; permissions: Array<{ permission: { key: string } }> } }>);

    expect(permissions).toEqual(expect.arrayContaining(['dataset.read', 'analysis.execute']));
  });

  it('checks whether a permission is granted', () => {
    expect(hasPermission(['dataset.read', 'report.read'], 'dataset.read')).toBe(true);
    expect(hasPermission(['dataset.read', 'report.read'], 'user.manage')).toBe(false);
  });
});
