"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// import { AdminRepoMongo } from '../../database/repositories/adminRepoMongo';
// import VendorRepoMongo from '../../database/repositories/vendorRepositories';
// import { MailService } from '../../services/MailService';
const adminMailService_1 = require("../../services/emailService/adminMailService");
const vendorRepoMongo_1 = __importDefault(require("../../repositories/vendorRepoMongo"));
const adminRepoMongo_1 = require("../../repositories/adminRepoMongo");
const userRepoMongo_1 = __importDefault(require("../../repositories/userRepoMongo"));
const adminLogin_1 = require("../../services/adminService/adminLogin");
const findAllVendors_1 = require("../../services/adminService/findAllVendors");
const findVendorForApprove_1 = require("../../services/adminService/findVendorForApprove");
const getAllUsers_1 = require("../../services/adminService/getAllUsers");
const userBlock_1 = __importDefault(require("../../services/adminService/userBlock"));
const vendorApprovel_1 = require("../../services/adminService/vendorApprovel");
const vendorBlock_1 = __importDefault(require("../../services/adminService/vendorBlock"));
const vendorReject_1 = require("../../services/adminService/vendorReject");
const adminAuthService_1 = __importDefault(require("../../services/authService/adminAuthService"));
const adminController_1 = require("../../controllers/adminController");
// export const userRepository = new UserRepoMongo();
// export const adminRepository = new AdminRepoMongo();
//  export const vendorRepository = new VendorRepoMongo();
// export const mailService = new MailService()
class DIAdminContainer {
    constructor() {
        this.instances = new Map();
    }
    setup() {
        return __awaiter(this, void 0, void 0, function* () {
            // Repositories
            this.instances.set('vendorRepository', new vendorRepoMongo_1.default());
            this.instances.set('adminRepository', new adminRepoMongo_1.AdminRepoMongo());
            this.instances.set('userRepository', new userRepoMongo_1.default());
            this.instances.set('AuthService', new adminAuthService_1.default());
            // Services
            this.instances.set('MailService', new adminMailService_1.MailService());
            this.instances.set('AdminLoginService', new adminLogin_1.AdminLoginService(this.get('adminRepository'), this.get('AuthService')));
            this.instances.set('FindAllVendorsService', new findAllVendors_1.FindAllVendorsService(this.get('adminRepository')));
            this.instances.set('FindVendorforApproveService', new findVendorForApprove_1.FindVendorforApproveService(this.get('vendorRepository')));
            this.instances.set('FindAllUsersService', new getAllUsers_1.FindAllUsersService(this.get('adminRepository')));
            this.instances.set('UpdateUserBlockService', new userBlock_1.default(this.get('userRepository')));
            this.instances.set('VendorApprovelService', new vendorApprovel_1.VendorApprovelService(this.get('vendorRepository'), this.get('MailService')));
            this.instances.set('UpdateVendorBlockService', new vendorBlock_1.default(this.get('vendorRepository')));
            this.instances.set('VendorRejectService', new vendorReject_1.VendorRejectService(this.get('vendorRepository'), this.get('MailService')));
            // Controller
            this.instances.set('AdminController', new adminController_1.AdminController(this.get('AdminLoginService'), this.get('FindAllVendorsService'), this.get('FindVendorforApproveService'), this.get('VendorApprovelService'), this.get('VendorRejectService'), this.get('UpdateVendorBlockService'), this.get('UpdateUserBlockService'), this.get('FindAllUsersService'), this.get('MailService')));
        });
    }
    get(name) {
        return this.instances.get(name);
    }
}
exports.default = DIAdminContainer;
