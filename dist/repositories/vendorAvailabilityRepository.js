"use strict";
// import {VendorAvailability,IVendorAvailability} from "../DB/schema/VendorAvailability.model";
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
const VendorAvailability_model_1 = __importDefault(require("../DB/schema/VendorAvailability.model"));
class VendorAvailabilityRepository {
    getByVendorId(vendorId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield VendorAvailability_model_1.default.findOne({ vendorId });
        });
    }
    addOrUpdateSlot(vendorId, slot) {
        return __awaiter(this, void 0, void 0, function* () {
            let availability = yield VendorAvailability_model_1.default.findOne({ vendorId });
            if (!availability) {
                availability = new VendorAvailability_model_1.default({ vendorId, slots: [slot] });
            }
            else {
                const existingSlotIndex = availability.slots.findIndex(s => s.date === slot.date);
                if (existingSlotIndex !== -1) {
                    availability.slots[existingSlotIndex] = slot; // Update existing slot
                }
                else {
                    availability.slots.push(slot); // Add new slot
                }
            }
            return yield availability.save();
        });
    }
    deleteSlot(vendorId, date) {
        return __awaiter(this, void 0, void 0, function* () {
            const availability = yield VendorAvailability_model_1.default.findOne({ vendorId });
            if (!availability)
                return null;
            availability.slots = availability.slots.filter(s => s.date !== date);
            return yield availability.save();
        });
    }
}
exports.default = VendorAvailabilityRepository;
