import express, { Request, Response, Router } from 'express';
// import { vendorRepository, otpService, authService ,upload} from '../../infrastructure/config/dependency/vendorDependincies';
// import authenticateToken from '../../infrastructure/middleware/vendorAuth';
import {upload} from "../services/otherServices/s3UploadService"

// import { vendorRepository, otpService, authService,upload,postRepository } from '../core/dependencies/vendorDependencies';
import PostController from '../controllers/postController';

import DIPostContainer from '../core/dependencies/postDependencies';




const diPostContainer = new DIPostContainer();
diPostContainer.setup();

const postController = diPostContainer.get<PostController>('PostController');
const router: Router = express.Router();

// const vendorController = new VendorController(vendorRepository, otpService,authService);




//post Route

router.get('/fetch-sevices',postController.displayPosts.bind(postController))
router.get('/sevice-ById/:id',postController.getPostById.bind(postController))
// router.post('/service/:id/reviews',postController.addReview.bind(postController))


export default router;