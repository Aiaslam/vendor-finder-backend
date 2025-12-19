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
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const passwordStrength_1 = require("../../core/utils/validators/passwordStrength");
class updateUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    execute(userId, userData) {
        return __awaiter(this, void 0, void 0, function* () {
            const updatePayload = Object.assign({}, userData);
            if (userData.password) {
                (0, passwordStrength_1.assertStrongPassword)(userData.password); // Block weak passwords on profile edits as well.
                updatePayload.password = yield bcryptjs_1.default.hash(userData.password, 10); // Re-hash incoming passwords before persistence.
            }
            return yield this.userRepository.updateUser(userId, updatePayload);
        });
    }
}
exports.default = updateUserService;
