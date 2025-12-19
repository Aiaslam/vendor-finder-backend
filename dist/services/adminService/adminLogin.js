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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminLoginService = void 0;
class AdminLoginService {
    constructor(adminRepository, authService) {
        this.adminRepository = adminRepository;
        this.authService = authService;
    }
    execute(email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const admin = yield this.adminRepository.getAdminByEmail(email);
            if (!admin || admin.role !== 'admin') {
                throw new Error('Invalid credentials'); // Return generic message to avoid leaking account existence.
            }
            const isPassword = yield this.authService.comparePassword(password, admin.password); // Always compare hashed passwords from storage.
            if (!isPassword) {
                throw new Error('Invalid credentials');
            }
            return {
                admin,
                token: this.authService.generateToken(admin),
            };
        });
    }
}
exports.AdminLoginService = AdminLoginService;
