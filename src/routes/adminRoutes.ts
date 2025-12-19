import express from 'express';
//  import { adminRepository, vendorRepository,mailService} from '../../infrastructure/config/dependency/adminDepedences';
// import AuthService from '../../application/interfaces/AuthService/adminAuthService';
import { AdminController } from '../controllers/adminController';
import AuthService from '../services/authService/adminAuthService';
import DIAdminContainer from '../core/dependencies/adminDependences';

const diContainer = new DIAdminContainer();
 diContainer.setup();

const adminController = diContainer.get<AdminController>('AdminController');
console.log('adminController:,',adminController);


// import {  adminRepository, vendorRepository,mailService,userRepository } from '../core/dependencies/adminDependences';
const authservice= new AuthService()
// const adminController = new AdminController(adminRepository,vendorRepository,authservice,mailService,userRepository);

const router = express.Router();

router.post('/login', adminController.login.bind(adminController));
router.get('/vendors/awaiting-approval', adminController.getVendorsAwaitingApproval.bind(adminController));
router.post('/vendors/approve/:vendorId', adminController.approveVendor.bind(adminController));
router.post('/vendors/reject/:vendorId', adminController.rejectVendor.bind(adminController));
router.post('/block-Vendor/:vendorId', adminController.vendorBlock.bind(adminController));
router.post('/block-user/:userId', adminController.userBlock.bind(adminController));
router.get('/getAllVendors', adminController.getAllVendors.bind(adminController));
router.get('/getAllUsers', adminController.getAllUsers.bind(adminController));

export default router;
