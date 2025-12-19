import express from 'express';
// import authenticateToken from '../../infrastructure/middleware/auth';
// import { userRepository, authService, otpService } from '../../infrastructure/config/dependences';
// import UserController from '../controllers/UserController';
import authenticateToken from '../core/middlewares/auth';
import UserController from '../controllers/userController';
import DIUserContainer from '../core/dependencies/userDependences';
import userIsBlocked from '../core/middlewares/userIsBlocked';

const diContainer = new DIUserContainer();
diContainer.setup();

const userController = diContainer.get<UserController>('UserController');
console.log('userController:,',userController);

// import UserController from '../controllers/UserController';
// import {  userRepository, authService, otpService } from '../core/dependencies/userDependences';
const router = express.Router();
// const userController = new UserController(userRepository, authService, otpService);

router.post('/signup/send-otp', userController.sendOtp.bind(userController));
router.post('/signup/verify-otp', userController.verifyOtp.bind(userController));
router.post('/login', userController.login.bind(userController));
router.put('/update', authenticateToken,userIsBlocked, userController.update.bind(userController));
router.get('/:id', userController.getUserById.bind(userController));
router.post('/logout', userController.logout.bind(userController));
router.post('/signup/invalidate-otp',userController.invalidate_Otp.bind(userController))
router.post('/signup/resend-otp',userController.sendOtp.bind(userController))

export default router;
