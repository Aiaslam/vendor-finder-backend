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
exports.AdminRepoMongo = void 0;
// import AdminModel from '../models/adminModel';
const admin_model_1 = __importDefault(require("../DB/schema/admin.model"));
// import { AdminRepository } from '../../../domain/repositories/AdminRepository';
const vendor_model_1 = require("../DB/schema/vendor.model");
const user_model_1 = __importDefault(require("../DB/schema/user.model"));
class AdminRepoMongo {
    // Find admin by ID
    getAdminById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const admin = yield admin_model_1.default.findById(id).exec();
                return admin ? admin.toObject() : null;
            }
            catch (error) {
                console.error('Error fetching admin by ID:', error);
                throw error;
            }
        });
    }
    // Find admin by email
    getAdminByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const admin = yield admin_model_1.default.findOne({ email }).exec();
                return admin ? admin.toObject() : null;
            }
            catch (error) {
                console.error('Error fetching admin by email:', error);
                throw error;
            }
        });
    }
    // Create new admin
    createAdmin(admin) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newAdmin = new admin_model_1.default(admin);
                yield newAdmin.save();
            }
            catch (error) {
                console.error('Error creating new admin:', error);
                throw error;
            }
        });
    }
    getAllUsers() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const user = yield user_model_1.default.find().exec();
                return user;
            }
            catch (error) {
                console.error('Error fetching admin by ID:', error);
                throw error;
            }
        });
    }
    getAllVendors() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const vendor = yield vendor_model_1.Vendor.find().exec();
                return vendor;
            }
            catch (error) {
                console.error('Error fetching admin by ID:', error);
                throw error;
            }
        });
    }
}
exports.AdminRepoMongo = AdminRepoMongo;
