"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerController = registerController;
exports.loginController = loginController;
const service_1 = require("./service");
async function registerController(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Email and password are required' } });
            return;
        }
        const result = await (0, service_1.registerUser)(email, password);
        res.status(201).json({ success: true, data: result });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unable to register user';
        res.status(400).json({ success: false, error: { code: 'REGISTRATION_FAILED', message } });
    }
}
async function loginController(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Email and password are required' } });
            return;
        }
        const result = await (0, service_1.loginUser)(email, password);
        res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unable to log in';
        res.status(401).json({ success: false, error: { code: 'AUTHENTICATION_FAILED', message } });
    }
}
//# sourceMappingURL=controller.js.map