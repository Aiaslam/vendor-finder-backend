"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorAvailability = void 0;
class VendorAvailability {
    constructor(id = null, vendorId, slots, // Default empty slots
    createdAt = new Date(), // Default to current date
    updatedAt = new Date() // Default to current date
    ) {
        this.id = id;
        this.vendorId = vendorId;
        this.slots = slots;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
exports.VendorAvailability = VendorAvailability;
