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
const vendorRepoMongo_1 = __importDefault(require("../../repositories/vendorRepoMongo"));
const vendorAvailabilityRepository_1 = __importDefault(require("../../repositories/vendorAvailabilityRepository"));
const vendorAuthService_1 = __importDefault(require("../../services/authService/vendorAuthService"));
const otpService_1 = __importDefault(require("../../services/emailService/otpService"));
const completeProfile_1 = require("../../services/vendorService/completeProfile");
// import CreateVendorService from "../../services/vendorService/createVendor";
const editVendor_1 = __importDefault(require("../../services/vendorService/editVendor"));
const getVendorById_1 = __importDefault(require("../../services/vendorService/getVendorById"));
const loginVendor_1 = __importDefault(require("../../services/vendorService/loginVendor"));
const sendOtp_1 = __importDefault(require("../../services/vendorService/sendOtp"));
const updateVendor_1 = __importDefault(require("../../services/vendorService/updateVendor"));
const updateVendorStatus_1 = __importDefault(require("../../services/vendorService/updateVendorStatus"));
const verifyOtp_1 = __importDefault(require("../../services/vendorService/verifyOtp"));
const getVendorAvailability_1 = __importDefault(require("../../services/vendorService/getVendorAvailability"));
const EditVendorAvailabilityService_1 = __importDefault(require("../../services/vendorService/EditVendorAvailabilityService"));
const deleteSlot_1 = __importDefault(require("../../services/vendorService/deleteSlot"));
// const userRepository = new UserRepositoryImpl(userRepositoryMongo);
const vendorController_1 = __importDefault(require("../../controllers/vendorController"));
// const vendorRepository = new VendorRepositoryMongo();
// const postRepository= new PostRepoMongo()
// // Instantiate the vendor repository implementation
// // const vendorRepository = new VendorRepositoryImpl(vendorRepositoryMongo);
// // Instantiate the authentication service
// const authService = new AuthService(vendorRepository);
// // Instantiate the OTP service
// const otpService = new OtpService();
// // Export the services
// export {
//   vendorRepository,
//   postRepository,
//   authService,
//   otpService,
//   upload
// };
class DIVendorContainer {
    constructor() {
        this.instances = new Map();
    }
    setup() {
        return __awaiter(this, void 0, void 0, function* () {
            // Repositories
            this.instances.set('vendorRepository', new vendorRepoMongo_1.default());
            this.instances.set('vendorAvailabilityRepo', new vendorAvailabilityRepository_1.default());
            // Services
            this.instances.set('OtpService', new otpService_1.default());
            this.instances.set('AuthService', new vendorAuthService_1.default(this.get('vendorRepository')));
            this.instances.set('CompleteProfileService', new completeProfile_1.CompleteProfileService(this.get('vendorRepository')));
            // this.instances.set('CreateVendorService', new CreateVendorService(this.get('vendorRepository')));
            this.instances.set('EditVendorService', new editVendor_1.default(this.get('vendorRepository')));
            this.instances.set('GetVendorByIdService', new getVendorById_1.default(this.get('vendorRepository')));
            this.instances.set('SendOtpService', new sendOtp_1.default(this.get('vendorRepository'), this.get('OtpService')));
            this.instances.set('LoginVendorService', new loginVendor_1.default(this.get('AuthService')));
            this.instances.set('VerifyOtpService', new verifyOtp_1.default(this.get('vendorRepository'), this.get('OtpService')));
            this.instances.set('UpdateVendorService', new updateVendor_1.default(this.get('vendorRepository')));
            this.instances.set('UpdateVendorStatusService', new updateVendorStatus_1.default(this.get('vendorRepository')));
            this.instances.set('GetVendorAvailabilityService', new getVendorAvailability_1.default(this.get('vendorAvailabilityRepo')));
            this.instances.set('EditVendorAvailabilityService', new EditVendorAvailabilityService_1.default(this.get('vendorAvailabilityRepo')));
            this.instances.set('DeleteSlotService', new deleteSlot_1.default(this.get('vendorAvailabilityRepo')));
            // Controller
            this.instances.set('VendorController', new vendorController_1.default(this.get('SendOtpService'), this.get('VerifyOtpService'), this.get('LoginVendorService'), this.get('UpdateVendorService'), this.get('EditVendorService'), this.get('GetVendorByIdService'), this.get('UpdateVendorStatusService'), this.get('CompleteProfileService'), this.get('OtpService'), this.get('AuthService'), this.get('GetVendorAvailabilityService'), this.get('EditVendorAvailabilityService'), this.get('DeleteSlotService')));
        });
    }
    get(name) {
        return this.instances.get(name);
    }
}
exports.default = DIVendorContainer;
