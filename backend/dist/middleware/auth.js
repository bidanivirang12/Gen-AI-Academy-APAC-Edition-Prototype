"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.requirePermission = requirePermission;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const service_1 = require("../auth/service");
function authenticate(req, res, next) {
    const header = req.get('authorization');
    if (!header?.startsWith('Bearer ')) {
        res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing bearer token' } });
        return;
    }
    const token = header.slice(7);
    try {
        const decoded = jsonwebtoken_1.default.verify(token, config_1.config.jwtAccessTokenSecret);
        res.locals.user = decoded;
        next();
    }
    catch {
        res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Invalid bearer token' } });
    }
}
function requirePermission(permission) {
    return (req, res, next) => {
        const user = res.locals.user;
        if (!user) {
            res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing authenticated user' } });
            return;
        }
        if (!(0, service_1.hasPermission)(user.permissions, permission)) {
            res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Permission denied' } });
            return;
        }
        next();
    };
}
//# sourceMappingURL=auth.js.map