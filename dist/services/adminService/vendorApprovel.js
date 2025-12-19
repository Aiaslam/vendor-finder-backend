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
exports.VendorApprovelService = void 0;
class VendorApprovelService {
    constructor(VendorRepository, Mailservice) {
        this.VendorRepository = VendorRepository;
        this.Mailservice = Mailservice;
    }
    execute(vendorId) {
        return __awaiter(this, void 0, void 0, function* () {
            const vendor = yield this.VendorRepository.getVendorById(vendorId);
            if (!vendor) {
                throw new Error('Vendor not found');
            }
            vendor.status = 'approved';
            yield this.VendorRepository.updateVendor(vendor);
            yield this.Mailservice.sendApprovalEmail(vendor.email, vendor.vendorName);
            return true;
        });
    }
}
exports.VendorApprovelService = VendorApprovelService;
