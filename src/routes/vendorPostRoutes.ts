import express, { Request, Response, Router } from 'express';
import authenticateToken from '../core/middlewares/vendorAuth';
import checkIfVendorBlocked from '../core/middlewares/checkIfVendorBlocked';
import {upload} from "../services/otherServices/s3UploadService";
import PostController from '../controllers/postController';
import DIPostContainer from '../core/dependencies/postDependencies';

const diPostContainer = new DIPostContainer();
diPostContainer.setup();

const postController = diPostContainer.get<PostController>('PostController');
const router: Router = express.Router();

// Vendor post routes - all require authentication
router.post('/upload-post', authenticateToken, checkIfVendorBlocked, upload.array('images', 10), postController.createPost.bind(postController));
router.get('/get-Vendor-posts/:id', authenticateToken, checkIfVendorBlocked, postController.getVendorPost.bind(postController));
router.put('/update-post/:id', authenticateToken, checkIfVendorBlocked, postController.updateVendorPost.bind(postController));
router.delete('/delete-post/:id', authenticateToken, checkIfVendorBlocked, postController.deleteVendorPost.bind(postController));

export default router;