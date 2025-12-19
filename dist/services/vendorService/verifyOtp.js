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
const vendor_1 = __importDefault(require("../../models/vendor"));
// import Vendor from '../../../domain/entities/Vendor';
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class VerifyOtpService {
    constructor(vendorRepository, otpService) {
        this.vendorRepository = vendorRepository;
        this.otpService = otpService;
    }
    execute(vendorData, otp) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('otp from backend and email', vendorData.email, otp);
            const isValidOtp = yield this.otpService.verifyOtp(vendorData.email, otp);
            console.log(isValidOtp, 'this is the result of isValidOtp');
            if (!isValidOtp) {
                throw new Error('Invalid OTP');
            }
            const hashedPassword = yield bcryptjs_1.default.hash(vendorData.password, 10);
            // id: string | null;
            // businessName: string;
            // vendorName: string;
            // email: string;
            // phoneNumber: string;
            // businessType: string;
            // password: string;
            // status: string;
            // createdAt: Date;
            // updatedAt: Date;
            // role: string;
            // postData.priceRange, 
            // { average: 0, count: 0 }, // Default ratings
            // [] 
            const vendor = new vendor_1.default(null, vendorData.businessName, vendorData.vendorName, vendorData.email, vendorData.phoneNumber, vendorData.businessType, vendorData.priceRange, { average: 0, count: 0 }, [], hashedPassword, 'pending', 'Vendor', false, false, new Date(), new Date());
            //       const vendor = new Vendor(
            //         vendorData.id,
            //         vendorData.businessName,
            //         vendorData.vendorName,
            //         vendorData.email,
            //         vendorData.phoneNumber,
            //         vendorData.businessType,
            //         vendorData.password,
            //         vendorData.role,
            //         vendorData.status,
            //         vendorData.profilePhoto,
            //         vendorData.description,
            //         vendorData.location,
            //         vendorData.createdAt,
            //         vendorData.updatedAt 
            //       ); 
            const newVendor = yield this.vendorRepository.createVendor(vendor);
            const token = jsonwebtoken_1.default.sign({ id: newVendor === null || newVendor === void 0 ? void 0 : newVendor.id, role: newVendor === null || newVendor === void 0 ? void 0 : newVendor.role }, "_jwt_secretqwer", { expiresIn: '1h' });
            console.log(newVendor, 'newVendor this what created');
            //    const result= this.producer(newVendor,'Vendor-Signup','signup-vendor')
            //  console.log('result of the prducer after sending',result);
            // const producer = this.kafka.producer();
            // await producer.connect();
            // await producer.send({
            //   topic: 'vendor-signup',
            //   messages: [{ value: JSON.stringify(newVendor) }],
            // });
            // await producer.disconnect();
            console.log('just before sending the both vendor and token:', newVendor, token);
            return { newVendor: newVendor, token };
        });
    }
}
exports.default = VerifyOtpService;
