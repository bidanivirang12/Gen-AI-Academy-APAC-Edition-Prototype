"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const controller_1 = require("./controller");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/register', controller_1.registerController);
exports.authRouter.post('/login', controller_1.loginController);
//# sourceMappingURL=routes.js.map