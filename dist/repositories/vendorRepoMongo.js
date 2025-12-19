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
const vendor_model_1 = require("../DB/schema/vendor.model");
class VendorRepoMongo {
    getVendorById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield vendor_model_1.Vendor.findById(id).exec();
            }
            catch (error) {
                throw new Error('Error retrieving vendor by ID');
            }
        });
    }
    getVendorByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield vendor_model_1.Vendor.findOne({ email }).exec();
            }
            catch (error) {
                throw new Error('Error retrieving vendor by email');
            }
        });
    }
    //   async getVendorByPhone(phone: string): Promise<any> {
    //     try {
    //       return await Vendor.findOne({ phone }).exec();
    //     } catch (error) {
    //       throw new Error('Error retrieving vendor by phone');
    //     }
    //   }
    createVendor(vendor) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newVendor = new vendor_model_1.Vendor(vendor);
                return yield newVendor.save();
            }
            catch (error) {
                throw new Error('Error creating new vendor');
            }
        });
    }
    updateVendor(vendor) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield vendor_model_1.Vendor.findByIdAndUpdate(vendor.id, { $set: vendor }, { new: true }).exec();
            }
            catch (error) {
                throw new Error('Error updating vendor');
            }
        });
    }
    editVendor(vendorId, vendor) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield vendor_model_1.Vendor.findByIdAndUpdate(vendorId, { $set: vendor }, { new: true }).exec();
            }
            catch (error) {
                throw new Error('Error updating vendor');
            }
        });
    }
    findVendors(filters, page, limit) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const skip = (page - 1) * limit;
                const query = { status: true };
                if (filters.category)
                    query.category = filters.category;
                if (filters.location)
                    query.location = filters.location;
                if (filters.minPrice && filters.maxPrice) {
                    query["priceRange.min"] = { $lte: filters.maxPrice };
                    query["priceRange.max"] = { $gte: filters.minPrice };
                }
                return vendor_model_1.Vendor.find(query).skip(skip).limit(limit);
            }
            catch (error) {
                throw new Error('Error while finding vendor');
            }
        });
    }
    countVendors(filters) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const query = { isApproved: true };
                if (filters.category)
                    query.category = filters.category;
                if (filters.location)
                    query.location = filters.location;
                if (filters.minPrice && filters.maxPrice) {
                    query["priceRange.min"] = { $lte: filters.maxPrice };
                    query["priceRange.max"] = { $gte: filters.minPrice };
                }
                return vendor_model_1.Vendor.countDocuments(query);
            }
            catch (error) {
                throw new Error('Error while finding vendor');
            }
        });
    }
    updateVendorStatus(id, status) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield vendor_model_1.Vendor.findByIdAndUpdate(id, { status }, { new: true }).exec();
            }
            catch (error) {
                throw new Error('Error updating vendor status');
            }
        });
    }
    updateBlock(id, isBlocked) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield vendor_model_1.Vendor.findByIdAndUpdate(id, { isBlocked }, { new: true }).exec();
            }
            catch (error) {
                throw new Error('Error updating vendor status');
            }
        });
    }
    getVendorsAwaitingApproval() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                return yield vendor_model_1.Vendor.find({ status: 'pending' }).exec();
            }
            catch (error) {
                console.error("Error fetching vendors awaiting approval:", error);
                return [];
            }
        });
    }
}
exports.default = VendorRepoMongo;
