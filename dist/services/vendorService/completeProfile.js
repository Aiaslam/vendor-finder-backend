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
exports.CompleteProfileService = void 0;
class CompleteProfileService {
    constructor(vendorRepo) {
        this.vendorRepo = vendorRepo;
    }
    exicute(vendorData) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('inside the complete profile service of vendor sevice');
            const updatedResult = yield this.vendorRepo.updateVendor(vendorData);
            console.log('this is updatedResult inside the coplete profile service and it is what goin to return');
            return updatedResult;
        });
    }
}
exports.CompleteProfileService = CompleteProfileService;
