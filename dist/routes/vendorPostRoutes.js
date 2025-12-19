"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// import { vendorRepository, otpService, authService ,upload} from '../../infrastructure/config/dependency/vendorDependincies';
// import authenticateToken from '../../infrastructure/middleware/vendorAuth';
const s3UploadService_1 = require("../services/otherServices/s3UploadService");
const postDependencies_1 = __importDefault(require("../core/dependencies/postDependencies"));
const diPostContainer = new postDependencies_1.default();
diPostContainer.setup();
const postController = diPostContainer.get('PostController');
const router = express_1.default.Router();
// const vendorController = new VendorController(vendorRepository, otpService,authService);
//post Route
router.post('/upload-post', s3UploadService_1.upload.array('images', 10), postController.createPost.bind(postController));
router.get('/get-Vendor-posts/:id', postController.getVendorPost.bind(postController));
router.put('/update-post/:id', postController.updateVendorPost.bind(postController));
router.delete('/delete-post/:id', postController.deleteVendorPost.bind(postController));
exports.default = router;
