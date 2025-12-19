"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const vendorAuth_1 = __importDefault(require("../core/middlewares/vendorAuth"));
const s3UploadService_1 = require("../services/otherServices/s3UploadService");
const checkIfVendorBlocked_1 = __importDefault(require("../core/middlewares/checkIfVendorBlocked"));
const vendorDependencies_1 = __importDefault(require("../core/dependencies/vendorDependencies"));
const postDependencies_1 = __importDefault(require("../core/dependencies/postDependencies"));
const diContainer = new vendorDependencies_1.default();
diContainer.setup();
const vendorController = diContainer.get('VendorController');
const diPostContainer = new postDependencies_1.default();
diPostContainer.setup();
const postController = diPostContainer.get('PostController');
const router = express_1.default.Router();
const ensureVendorContext = (req, res, next) => {
    if (!req.vendor) {
        res.status(401).json({ error: 'Vendor not authenticated' });
        return;
    }
    if (req.params.vendorId && req.params.vendorId !== req.vendor.id) {
        res.status(403).json({ error: 'Cannot act on another vendor resource' }); // Guard cross-tenant access before hitting controllers/services.
        return;
    }
    if (req.body && typeof req.body === 'object') {
        req.body.vendorId = req.vendor.id; // Ensure downstream services always receive the authenticated vendor id.
    }
    next();
};
// const vendorController = new VendorController(vendorRepository, otpService,authService);
// Define route handlers with proper type annotations
router.post('/signup/send-otp', vendorController.sendOtp.bind(vendorController));
router.post('/verify-otp', vendorController.verifyOtp.bind(vendorController));
router.post('/login', vendorController.login.bind(vendorController));
router.put('/update', vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, vendorController.update.bind(vendorController)); // Protect vendor updates with auth + block checks.
router.get('/:id', vendorController.getVendorById.bind(vendorController));
router.post('/signup/resend-otp', vendorController.sendOtp.bind(vendorController));
router.post('/otp-expire', vendorController.invalidateOtp.bind(vendorController));
router.put('/complete-profile', vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, s3UploadService_1.upload.single('profilePicture'), vendorController.completeProfile.bind(vendorController));
router.put('/update-profile', vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, s3UploadService_1.upload.single('profilePicture'), vendorController.update.bind(vendorController));
router.get("/get-Availability/:vendorId", vendorController.getAvailability.bind(vendorController));
router.post("/update-Availability/:vendorId", vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, vendorController.updateAvailability.bind(vendorController)); // Require auth and explicit vendorId param to align with controller expectations.
router.delete("/availability/:vendorId/:date", vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, vendorController.deleteSlot.bind(vendorController));
//post Route
router.post('/upload-post', vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, s3UploadService_1.upload.array('images', 10), postController.createPost.bind(postController));
router.get('/get-Vendor-posts/:id', postController.getVendorPost.bind(postController));
router.put('/update-post/:id', vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, postController.updateVendorPost.bind(postController));
router.delete('/delete-post/:id', vendorAuth_1.default, checkIfVendorBlocked_1.default, ensureVendorContext, postController.deleteVendorPost.bind(postController));
exports.default = router;
