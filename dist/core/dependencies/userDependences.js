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
// import UserRepoMongo from '../database/repositories/UserRepoMongo';
// import OtpService from '../../application/interfaces/emailService/Otpservice';
// import AuthService from '../../application/interfaces/AuthService/UserAuthService';
// import UserRepositoryImpl from '../../presentation/gateways/UserRepositoryImpl';
const userRepoMongo_1 = __importDefault(require("../../repositories/userRepoMongo"));
const userAuthService_1 = __importDefault(require("../../services/authService/userAuthService"));
const otpService_1 = __importDefault(require("../../services/emailService/otpService"));
// import CreateUserService from '../../services/userServices/createUser';
const getUserById_1 = __importDefault(require("../../services/userServices/getUserById"));
const loginUser_1 = __importDefault(require("../../services/userServices/loginUser"));
const logOutUser_1 = __importDefault(require("../../services/userServices/logOutUser"));
const sendOtp_1 = __importDefault(require("../../services/userServices/sendOtp"));
const updateUser_1 = __importDefault(require("../../services/userServices/updateUser"));
const verifyOtp_1 = __importDefault(require("../../services/userServices/verifyOtp"));
const userController_1 = __importDefault(require("../../controllers/userController"));
// const userRepository = new UserRepoMongo();
// // const userRepository = new UserRepositoryImpl(userRepositoryMongo);
// const authService = new AuthService(userRepository);
// const otpService = new OtpService();
// export {
//   userRepository,
//   authService,
//   otpService
// };
// // class DIUserContainer {
//   private instances: Map<string, any>;
//   constructor() {
//       this.instances = new Map();
//   }
//   async setup() {
//       this.instances.set('userRepository',  new UserRepoMongo());
//       this.instances.set('OtpService',  new OtpService());
//       this.instances.set('AuthService',  new AuthService(this.get('userRepository')));
//       this.instances.set('CreateUserService', new CreateUserService(this.get('userRepository')));
//       this.instances.set('GetUserByIdService', new GetUserByIdService(this.get('userRepository')));
//       this.instances.set('LoginUserService', new LoginUserService(this.get('AuthService')));
//       this.instances.set('LogOutService', new LogOutService(this.get('AuthService')));
//       this.instances.set('SendOtpService', new SendOtpService(this.get('userRepository'),this.get('OtpService')));
//       this.instances.set('updateUserService', new updateUserService(this.get('userRepository')));
//       this.instances.set('VerifyOtpService', new VerifyOtpService(this.get('userRepository'),this.get('OtpService')));
//       this.instances.set('userController', new UserController(this.get('userService')));
//   }
//   get(name:string) {
//       return this.instances.get(name);
//   }
// }
// module.exports = DIUserContainer;
class DIUserContainer {
    constructor() {
        this.instances = new Map();
    }
    setup() {
        return __awaiter(this, void 0, void 0, function* () {
            // Repositories
            this.instances.set('userRepository', new userRepoMongo_1.default());
            // Services
            this.instances.set('OtpService', new otpService_1.default());
            this.instances.set('AuthService', new userAuthService_1.default(this.get('userRepository')));
            //  this.instances.set('CreateUserService', new CreateUserService(this.get('userRepository')));
            this.instances.set('GetUserByIdService', new getUserById_1.default(this.get('userRepository')));
            this.instances.set('LoginUserService', new loginUser_1.default(this.get('AuthService')));
            this.instances.set('LogOutService', new logOutUser_1.default(this.get('AuthService')));
            this.instances.set('SendOtpService', new sendOtp_1.default(this.get('userRepository'), this.get('OtpService')));
            this.instances.set('UpdateUserService', new updateUser_1.default(this.get('userRepository')));
            this.instances.set('VerifyOtpService', new verifyOtp_1.default(this.get('userRepository'), this.get('OtpService')));
            // Controller
            this.instances.set('UserController', new userController_1.default(this.get('SendOtpService'), this.get('VerifyOtpService'), this.get('LoginUserService'), this.get('UpdateUserService'), this.get('GetUserByIdService'), this.get('LogOutService'), this.get('OtpService')));
        });
    }
    get(name) {
        return this.instances.get(name);
    }
}
exports.default = DIUserContainer;
