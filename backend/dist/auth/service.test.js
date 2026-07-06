"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const service_1 = require("./service");
(0, vitest_1.describe)('auth permission helpers', () => {
    (0, vitest_1.it)('collects permissions from assigned roles', () => {
        const permissions = (0, service_1.buildPermissionSet)([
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
        ]);
        (0, vitest_1.expect)(permissions).toEqual(vitest_1.expect.arrayContaining(['dataset.read', 'analysis.execute']));
    });
    (0, vitest_1.it)('checks whether a permission is granted', () => {
        (0, vitest_1.expect)((0, service_1.hasPermission)(['dataset.read', 'report.read'], 'dataset.read')).toBe(true);
        (0, vitest_1.expect)((0, service_1.hasPermission)(['dataset.read', 'report.read'], 'user.manage')).toBe(false);
    });
});
//# sourceMappingURL=service.test.js.map