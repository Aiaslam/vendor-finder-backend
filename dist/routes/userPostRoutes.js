"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const postDependencies_1 = __importDefault(require("../core/dependencies/postDependencies"));
const diPostContainer = new postDependencies_1.default();
diPostContainer.setup();
const postController = diPostContainer.get('PostController');
const router = express_1.default.Router();
// const vendorController = new VendorController(vendorRepository, otpService,authService);
//post Route
router.get('/fetch-sevices', postController.displayPosts.bind(postController));
router.get('/sevice-ById/:id', postController.getPostById.bind(postController));
router.post('/service/:id/reviews', postController.addReview.bind(postController));
exports.default = router;
