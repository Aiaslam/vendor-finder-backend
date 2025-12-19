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
// import UserRepository from "../../../domain/repositories/UserRepository";
const user_model_1 = __importDefault(require("../DB/schema/user.model"));
class UserRepoMongo {
    getUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findById(id).exec();
        });
    }
    getUserByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findOne({ email }).exec();
        });
    }
    // async getUserByPhone(phone: string): Promise<any> {
    //     return await User.findOne({ phone }).exec();
    // }
    createUser(user) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('inside the create user repo');
            console.log('passed got email inside hte repo', user);
            const newUser = new user_model_1.default(user);
            console.log('newUser and also in repo itself', newUser);
            try {
                const savedUser = yield newUser.save();
                console.log("await newUser.save()", savedUser);
                return savedUser;
            }
            catch (error) {
                console.error("Error while saving user:", error);
                throw error;
            }
        });
    }
    updateUser(userId, userData) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findByIdAndUpdate(userId, userData, { new: true }).exec();
        });
    }
    findUserByGoogleId(googleId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findOne({ googleId }).exec();
            ;
        });
    }
    updateBlock(id, isBlocked) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield user_model_1.default.findByIdAndUpdate(id, { isBlocked }, { new: true }).exec();
            }
            catch (error) {
                throw new Error('Error updating vendor status');
            }
        });
    }
}
exports.default = UserRepoMongo;
