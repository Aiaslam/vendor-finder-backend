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
// class VendorController {
class VendorController {
    constructor(sendOtpService, verifyOtpService, loginVendorService, updateVendorService, editVendorService, getVendorByIdService, updateVendorStatusService, completeProfileService, otpService, authService, getVendorAvailabilityService, editVendorAvailabilityService, deleteSlotService) {
        this.sendOtpService = sendOtpService;
        this.verifyOtpService = verifyOtpService;
        this.loginVendorService = loginVendorService;
        this.updateVendorService = updateVendorService;
        this.editVendorService = editVendorService;
        this.getVendorByIdService = getVendorByIdService;
        this.updateVendorStatusService = updateVendorStatusService;
        this.completeProfileService = completeProfileService;
        this.otpService = otpService;
        this.authService = authService;
        this.getVendorAvailabilityService = getVendorAvailabilityService;
        this.editVendorAvailabilityService = editVendorAvailabilityService,
            this.deleteSlotService = deleteSlotService;
    }
    sendOtp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const otp = yield this.sendOtpService.execute(req.body.email);
                res.status(200).json({ otp });
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    verifyOtp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.verifyOtpService.execute(req.body.userData, req.body.otp);
                res.status(200).json(result);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    login(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.loginVendorService.execute(req.body.email, req.body.password);
                res.status(200).json(result);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    update(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!req.vendor) {
                    res.status(401).json({ error: 'Vendor not authenticated' });
                    return;
                }
                const vendorPayload = Object.assign(Object.assign({}, req.body), { id: req.vendor.id }); // Force updates to use the authenticated vendor id to maintain boundary.
                const vendor = yield this.updateVendorService.execute(vendorPayload);
                res.status(200).json(vendor);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    getVendorById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const vendor = yield this.getVendorByIdService.execute(req.params.id);
                res.status(200).json(vendor);
            }
            catch (error) {
                this.handleError(res, error);
            }
        });
    }
    updateVendorStatus(vendorId, status) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const vendor = yield this.updateVendorStatusService.execute(vendorId, status);
                return vendor;
            }
            catch (error) {
                console.error('Vendor status update error:', error);
                throw new Error(error instanceof Error ? error.message : 'Unknown error occurred');
            }
        });
    }
    completeProfile(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!req.vendor || !req.vendor.id) {
                    return res.status(400).json({ error: 'Vendor ID is missing or unauthorized' });
                }
                const vendorId = req.vendor.id;
                const profilePhotoUrl = req.file ? req.file.location || null : null;
                const vendorProfileData = {
                    id: vendorId,
                    description: req.body.description,
                    location: req.body.location,
                    profilePhoto: profilePhotoUrl,
                    isProfileComplete: true,
                };
                const updatedVendor = yield this.completeProfileService.exicute(vendorProfileData);
                res.json({ message: 'Profile updated successfully', vendor: updatedVendor });
            }
            catch (error) {
                console.error('Error updating vendor profile:', error);
                res.status(500).json({ error: 'Error updating profile' });
            }
        });
    }
    invalidateOtp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const email = req.body.email;
                yield this.otpService.invalidateOtp(email);
                res.status(200).send({ message: 'OTP invalidated' });
            }
            catch (error) {
                res.status(401).send({ message: 'Invalid email' });
            }
        });
    }
    handleError(res, error) {
        console.error('Error:', error);
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        }
        else {
            res.status(400).json({ error: 'Unknown error occurred' });
        }
    }
    getAvailability(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { vendorId } = req.params;
                // console.log('vendor id from get availability controller',vendorId)
                const data = yield this.getVendorAvailabilityService.execute(vendorId);
                // console.log('this is the data  going to send to user side from getAvailability',data)
                res.status(200).json(data);
            }
            catch (error) {
                res.status(500).json({ error: "Internal Server Error" });
            }
        });
    }
    updateAvailability(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!req.vendor) {
                    res.status(401).json({ error: 'Vendor not authenticated' });
                    return;
                }
                const { vendorId } = req.params;
                if (vendorId && vendorId !== req.vendor.id) {
                    res.status(403).json({ error: 'Cannot modify another vendor availability' }); // Prevent cross-tenant updates.
                    return;
                }
                const { date, title, venue, description } = req.body;
                const slot = {
                    date,
                    isAvailable: false, // Mark as booked
                    eventDetails: { title, venue, description }
                };
                console.log(' vendorId, slots this is the data that got from the clint side on availability', vendorId, slot);
                const updatedAvailability = yield this.editVendorAvailabilityService.execute(vendorId, slot);
                console.log('this is the updated availability going to send to user side from updateAvailability@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@2', updatedAvailability);
                res.status(200).json(updatedAvailability);
            }
            catch (error) {
                console.log('this is the error message from creating the availability', error);
                res.status(500).json({ error: "Internal Server Error" });
            }
        });
    }
    deleteSlot(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!req.vendor) {
                    res.status(401).json({ error: 'Vendor not authenticated' });
                    return;
                }
                const { vendorId, date } = req.params;
                if (vendorId !== req.vendor.id) {
                    res.status(403).json({ error: 'Cannot modify another vendor availability' }); // Enforce vendor boundary on deletions.
                    return;
                }
                const updatedAvailability = yield this.deleteSlotService.execute(vendorId, date);
                res.json((updatedAvailability === null || updatedAvailability === void 0 ? void 0 : updatedAvailability.slots) || []);
            }
            catch (error) {
                res.status(500).json({ error: "Failed to delete slot" });
            }
        });
    }
}
exports.default = VendorController;
