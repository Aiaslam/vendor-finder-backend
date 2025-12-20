import express, { Response, Router, NextFunction } from 'express';
import authenticateToken from '../core/middlewares/vendorAuth';
import VendorController from '../controllers/vendorController';
import {upload} from "../services/otherServices/s3UploadService"
import checkIfVendorBlocked from '../core/middlewares/checkIfVendorBlocked';
import PostController from '../controllers/postController';
import DIVendorContainer from '../core/dependencies/vendorDependencies';
import DIPostContainer from '../core/dependencies/postDependencies';
import { CustomRequest } from '../core/shared/types/vendor/vendor';

const diContainer = new DIVendorContainer();
diContainer.setup();

const vendorController = diContainer.get<VendorController>('VendorController');

const diPostContainer = new DIPostContainer();
diPostContainer.setup();

const postController = diPostContainer.get<PostController>('PostController');
const router: Router = express.Router();

const ensureVendorContext = (req: CustomRequest, res: Response, next: NextFunction): void => {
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

router.post('/login',vendorController.login.bind(vendorController))

router.put('/update',authenticateToken,checkIfVendorBlocked, ensureVendorContext, vendorController.update.bind(vendorController)) // Protect vendor updates with auth + block checks.

router.get('/:id',vendorController.getVendorById.bind(vendorController))

router.post('/signup/resend-otp',vendorController.sendOtp.bind(vendorController))

router.post('/otp-expire',vendorController.invalidateOtp.bind(vendorController))

router.put('/complete-profile',authenticateToken,checkIfVendorBlocked, ensureVendorContext, upload.single('profilePicture') ,vendorController.completeProfile.bind(vendorController))
router.put('/update-profile',authenticateToken,checkIfVendorBlocked, ensureVendorContext, upload.single('profilePicture') ,vendorController.update.bind(vendorController))

router.get("/get-Availability/:vendorId", vendorController.getAvailability.bind(vendorController));
router.post("/update-Availability/:vendorId", authenticateToken,checkIfVendorBlocked, ensureVendorContext, vendorController.updateAvailability.bind(vendorController)) // Require auth and explicit vendorId param to align with controller expectations.
router.delete("/availability/:vendorId/:date", authenticateToken,checkIfVendorBlocked, ensureVendorContext, vendorController.deleteSlot.bind(vendorController))

router.post('/:id/reviews',vendorController.addReview.bind(vendorController))


//post Route

router.post('/upload-post',authenticateToken,checkIfVendorBlocked, ensureVendorContext, upload.array('images', 10) ,postController.createPost.bind(postController))
router.get('/get-Vendor-posts/:id',postController.getVendorPost.bind(postController))

router.put('/update-post/:id',authenticateToken,checkIfVendorBlocked, ensureVendorContext, postController.updateVendorPost.bind(postController))
router.delete('/delete-post/:id',authenticateToken,checkIfVendorBlocked, ensureVendorContext, postController.deleteVendorPost.bind(postController))

export default router;