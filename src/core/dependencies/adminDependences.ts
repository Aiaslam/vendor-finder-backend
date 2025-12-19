// import { AdminRepoMongo } from '../../database/repositories/adminRepoMongo';
// import VendorRepoMongo from '../../database/repositories/vendorRepositories';
// import { MailService } from '../../services/MailService';
import { MailService } from '../../services/emailService/adminMailService';
import VendorRepoMongo from '../../repositories/vendorRepoMongo';
import { AdminRepoMongo } from '../../repositories/adminRepoMongo';
import UserRepoMongo from '../../repositories/userRepoMongo';
import { AdminLoginService } from '../../services/adminService/adminLogin';
import { FindAllVendorsService } from '../../services/adminService/findAllVendors';
import { FindVendorforApproveService } from '../../services/adminService/findVendorForApprove';
import { FindAllUsersService } from '../../services/adminService/getAllUsers';
import UpdateUserBlockService from '../../services/adminService/userBlock';
import { VendorApprovelService } from '../../services/adminService/vendorApprovel';
import UpdateVendorBlockService from '../../services/adminService/vendorBlock';
import { VendorRejectService } from '../../services/adminService/vendorReject';
import AuthService from '../../services/authService/adminAuthService';
import { AdminController } from '../../controllers/adminController';
// export const userRepository = new UserRepoMongo();
// export const adminRepository = new AdminRepoMongo();
//  export const vendorRepository = new VendorRepoMongo();
// export const mailService = new MailService()



class DIAdminContainer {
    private instances: Map<string, any>;
  
    constructor() {
      this.instances = new Map();
    }
  
    setup() {
      // Repositories - set first
      const vendorRepository = new VendorRepoMongo();
      const adminRepository = new AdminRepoMongo();
      const userRepository = new UserRepoMongo();
      this.instances.set('vendorRepository', vendorRepository);
      this.instances.set('adminRepository', adminRepository);
      this.instances.set('userRepository', userRepository);

      // Services - set after repositories
      const authService = new AuthService();
      const mailService = new MailService();
      this.instances.set('AuthService', authService);
      this.instances.set('MailService', mailService);

      const adminLoginService = new AdminLoginService(adminRepository, authService);
      const findAllVendorsService = new FindAllVendorsService(adminRepository);
      const findVendorforApproveService = new FindVendorforApproveService(vendorRepository);
      const findAllUsersService = new FindAllUsersService(adminRepository);
      const updateUserBlockService = new UpdateUserBlockService(userRepository);
      const vendorApprovelService = new VendorApprovelService(vendorRepository, mailService);
      const updateVendorBlockService = new UpdateVendorBlockService(vendorRepository);
      const vendorRejectService = new VendorRejectService(vendorRepository, mailService);

      this.instances.set('AdminLoginService', adminLoginService);
      this.instances.set('FindAllVendorsService', findAllVendorsService);
      this.instances.set('FindVendorforApproveService', findVendorforApproveService);
      this.instances.set('FindAllUsersService', findAllUsersService);
      this.instances.set('UpdateUserBlockService', updateUserBlockService);
      this.instances.set('VendorApprovelService', vendorApprovelService);
      this.instances.set('UpdateVendorBlockService', updateVendorBlockService);
      this.instances.set('VendorRejectService', vendorRejectService);
  
      // Controller - set after all services
      this.instances.set('AdminController', new AdminController(
        adminLoginService,
        findAllVendorsService,
        findVendorforApproveService,
        vendorApprovelService,
        vendorRejectService,
        updateVendorBlockService,
        updateUserBlockService,
        findAllUsersService,
        mailService
      ));
    }
  
    get<T>(name: string): T {
      return this.instances.get(name);
    }
  }
  
  export default DIAdminContainer;
  