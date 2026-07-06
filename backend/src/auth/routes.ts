import { Router } from 'express';
import { validateBody } from '../middleware/validation';
import { loginController, refreshController, registerController, logoutController, logoutAllController } from './controller';
import { loginSchema, refreshSchema, registerSchema } from './schemas';

export const authRouter = Router();

authRouter.post('/register', validateBody(registerSchema), registerController);
authRouter.post('/login', validateBody(loginSchema), loginController);
authRouter.post('/refresh', validateBody(refreshSchema), refreshController);
authRouter.post('/logout', validateBody(refreshSchema), logoutController);
authRouter.post('/logout-all', logoutAllController);
