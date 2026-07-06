"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
exports.router = (0, express_1.Router)();
exports.router.get('/me', auth_1.authenticate, (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            user: res.locals.user,
        },
    });
});
exports.router.get('/reports', auth_1.authenticate, (0, auth_1.requirePermission)('report.read'), (_req, res) => {
    res.status(200).json({
        success: true,
        data: {
            reports: [],
        },
    });
});
//# sourceMappingURL=index.js.map