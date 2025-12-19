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
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_1 = require("../../models/user");
class UserAuthService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    signUp(userData) {
        return __awaiter(this, void 0, void 0, function* () {
            const hashedPassword = yield bcryptjs_1.default.hash(userData.password, 10);
            const user = new user_1.User(null, userData.name, userData.email, hashedPassword, 'user');
            const newUser = yield this.userRepository.createUser(user);
            const token = jsonwebtoken_1.default.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
            return { newUser, token };
        });
    }
    login(email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield this.userRepository.getUserByEmail(email);
            if (!user) {
                throw new Error('User not found');
            }
            const isPasswordValid = yield bcryptjs_1.default.compare(password, user.password);
            if (!isPasswordValid) {
                console.log('wrong password inside auth service');
                throw new Error('Invalid password');
            }
            const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
            console.log(user, token, 'user, token ');
            return { user, token };
        });
    }
    invalidateToken(token, blacklistToken) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                console.log('token from the userauthservice', token);
                console.log('blacklistToken from the userauthservice', blacklistToken);
                jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
                blacklistToken(token);
            }
            catch (err) {
                throw new Error('Invalid token');
            }
        });
    }
}
exports.default = UserAuthService;
