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
const errorutls_1 = require("../core/utils/errorUtl/errorutls");
// DisplayPostService
class PostController {
    constructor(createPostService, deletePostService, displayPostService, updatePostService, getVendorPostService, getPostByIdService, addReviewToPost) {
        this.createPostService = createPostService;
        this.deletePostService = deletePostService;
        this.displayPostService = displayPostService;
        this.updatePostService = updatePostService;
        this.getVendorPostService = getVendorPostService;
        this.getPostByIdService = getPostByIdService;
        this.addReviewToPost = addReviewToPost;
    }
    createPost(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('Inside the createPost controller');
            try {
                const { title, description, priceRange } = req.body;
                const vendorId = req.body.vendorId;
                console.log('Extracted fields:', { title, description, vendorId, priceRange });
                const images = req.files;
                if (!title || !description || !vendorId || !images || images.length === 0 || !priceRange) {
                    console.log('Missing required fields or images');
                    res.status(400).json({ error: 'Missing required fields or images' });
                    return;
                }
                const parsedPriceRange = typeof priceRange === 'string' ? JSON.parse(priceRange) : priceRange;
                const imageUrls = images.map((file) => file.location).filter((url) => url !== undefined);
                const post = yield this.createPostService.execute({
                    title,
                    description,
                    vendorId,
                    images: imageUrls,
                    priceRange: parsedPriceRange,
                });
                res.status(201).json({ post });
            }
            catch (error) {
                if ((0, errorutls_1.isErrorWithMessage)(error)) {
                    console.error('Error occurred:', error.message);
                    res.status(400).json({ error: error.message });
                }
                else {
                    console.error('An unknown error occurred:', error);
                    res.status(500).json({ error: 'An unknown error occurred' });
                }
            }
        });
    }
    getVendorPost(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const vendorId = req.params.id;
            try {
                const posts = yield this.getVendorPostService.execute(vendorId);
                res.status(200).json(posts);
            }
            catch (error) {
                if ((0, errorutls_1.isErrorWithMessage)(error)) {
                    console.error('Error occurred:', error.message);
                    res.status(400).json({ error: error.message });
                }
                else {
                    console.error('An unknown error occurred:', error);
                    res.status(500).json({ error: 'An unknown error occurred' });
                }
            }
        });
    }
    updateVendorPost(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const postId = req.params.id;
            const postData = req.body;
            try {
                const updatedPost = yield this.updatePostService.execute(postId, postData);
                res.status(200).json(updatedPost);
            }
            catch (error) {
                if ((0, errorutls_1.isErrorWithMessage)(error)) {
                    console.error('Error occurred:', error.message);
                    res.status(400).json({ error: error.message });
                }
                else {
                    console.error('An unknown error occurred:', error);
                    res.status(500).json({ error: 'An unknown error occurred' });
                }
            }
        });
    }
    deleteVendorPost(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const postId = req.params.id;
            try {
                const deletedPost = yield this.deletePostService.execute(postId);
                res.status(200).json(deletedPost);
            }
            catch (error) {
                if ((0, errorutls_1.isErrorWithMessage)(error)) {
                    console.error('Error occurred:', error.message);
                    res.status(400).json({ error: error.message });
                }
                else {
                    console.error('An unknown error occurred:', error);
                    res.status(500).json({ error: 'An unknown error occurred' });
                }
            }
        });
    }
    displayPosts(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { page = 1, limit = 10 } = req.query;
            console.log('inside the displaypost in controller');
            console.log('req.query:', page, limit);
            try {
                const result = yield this.displayPostService.execute(Number(page), Number(limit));
                res.json(result);
            }
            catch (error) {
                res.status(500).json({ message: 'Failed to fetch posts', error });
            }
        });
    }
    getPostById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const postId = req.params.id;
            try {
                const posts = yield this.getPostByIdService.execute(postId);
                res.status(200).json(posts);
            }
            catch (error) {
                if ((0, errorutls_1.isErrorWithMessage)(error)) {
                    console.error('Error occurred:', error.message);
                    res.status(400).json({ error: error.message });
                }
                else {
                    console.error('An unknown error occurred:', error);
                    res.status(500).json({ error: 'An unknown error occurred' });
                }
            }
        });
    }
    addReview(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('Inside the addReview');
            try {
                const { id } = req.params;
                console.log('this is the postId', id);
                console.log('this is the spostId', req.params);
                console.log('this is ths req.body', req.body);
                const { userId, comment, userName, rating } = req.body;
                console.log(userId, comment, rating);
                const updatedPost = yield this.addReviewToPost.execute(id, userId, userName, comment, rating);
                if (!updatedPost)
                    res.status(404).json({ error: "Post not found" });
                res.status(201).json(updatedPost);
            }
            catch (error) {
                if ((0, errorutls_1.isErrorWithMessage)(error)) {
                    console.error('Error occurred:', error.message);
                    res.status(400).json({ error: error.message });
                }
                else {
                    console.error('An unknown error occurred:', error);
                    res.status(500).json({ error: 'An unknown error occurred' });
                }
            }
        });
    }
}
exports.default = PostController;
