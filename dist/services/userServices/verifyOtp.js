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
const user_1 = require("../../models/user");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const passwordStrength_1 = require("../../core/utils/validators/passwordStrength");
class VerifyOtpService {
    constructor(userRepository, otpService) {
        this.userRepository = userRepository;
        this.otpService = otpService;
    }
    execute(userData, otp) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('inside verify otp 222');
            const isValidOtp = yield this.otpService.verifyOtp(userData.email, otp);
            console.log("!isValidOtp", !isValidOtp);
            console.log("this is the otp result from service layer", isValidOtp);
            console.log("!isValidOtp", !isValidOtp);
            console.log("isValidOtp==false", isValidOtp == false);
            if (isValidOtp == false) {
                console.log("this is the otp result from service layer", isValidOtp);
                throw new Error('invalid Otp');
            }
            else {
                console.log('entered the else block');
                (0, passwordStrength_1.assertStrongPassword)(userData.password); // Enforce stronger credentials before hashing.
                const hashedPassword = yield bcryptjs_1.default.hash(userData.password, 10); // Ensure stored password is always hashed.
                console.log('hashedPassword', hashedPassword);
                const user = new user_1.User(null, userData.name, userData.email, hashedPassword, 'user', false);
                console.log('user', user);
                const newUser = yield this.userRepository.createUser(user);
                console.log('newUser', newUser);
                const token = jsonwebtoken_1.default.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
                console.log('token', token);
                const userDetail = yield this.userRepository.getUserByEmail(userData.email);
                console.log('userDetail', userDetail);
                return { userDetail, token };
            }
            // } catch (error) {
            //     console.error('Error in VerifyOtp:', error);
            //     throw error; 
            // }
        });
    }
}
exports.default = VerifyOtpService;
