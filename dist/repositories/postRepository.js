"use strict";
// import IpostRepository from "./repoInterfaces/IpostRepository";
// // import { IPost } from "../../models/interfaces/Ipost"
// // import { IPost } from "../models/interfaces/Ipost"
// import  IPost from '../DB/schema/post.model';
// import Post from "../DB/schema/post.model";
// // Assuming you have a Mongoose model for posts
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
exports.PostRepoMongo = void 0;
const post_model_1 = __importDefault(require("../DB/schema/post.model")); // Assuming this is the correct path to your Mongoose schema
class PostRepoMongo {
    // Get post by ID
    getPostById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const post = yield post_model_1.default.findById(id).exec();
                return post ? post.toObject() : null;
            }
            catch (error) {
                console.error('Error fetching post by ID:', error);
                throw error;
            }
        });
    }
    // Create a new post
    createPost(post) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newPost = new post_model_1.default(post);
                const savedPost = yield newPost.save();
                return savedPost.toObject();
            }
            catch (error) {
                console.error('Error creating post:', error);
                throw error;
            }
        });
    }
    // Update an existing post
    updatePost(id, postData) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const updatedPost = yield post_model_1.default.findByIdAndUpdate(id, postData, { new: true } // Return the updated document
                ).exec();
                return updatedPost ? updatedPost.toObject() : null;
            }
            catch (error) {
                console.error('Error updating post:', error);
                throw error;
            }
        });
    }
    getPostsByVendorId(vendorId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const posts = yield post_model_1.default.find({ vendorId }).exec();
                return posts.map(post => post.toObject());
            }
            catch (error) {
                console.error('Error fetching posts by vendor ID:', error);
                throw error;
            }
        });
    }
    deletePost(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                console.log('inside the delete post repository!!!!!!!!!!!!');
                console.log('post id in deletepost repository', id);
                const deletedPost = yield post_model_1.default.findByIdAndDelete(id).exec();
                return deletedPost ? deletedPost.toObject() : null;
            }
            catch (error) {
                console.error('Error updating post:', error);
                throw error;
            }
        });
    }
    getPosts(page, limit) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                console.log('sucessfully reached the repository of post ');
                const skip = (page - 1) * limit;
                const posts = yield post_model_1.default.find({})
                    .skip(skip)
                    .limit(limit);
                console.log('this is the post going send from repository and newwwwwwww', posts);
                return posts;
            }
            catch (error) {
                console.error('Error updating post:', error);
                throw error;
            }
        });
    }
    addReview(postId, userId, userName, comment, rating) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                console.log('postId,userId,comment,rating  from add review repository!!!!!!!!!!!!......', postId, userId, comment, rating);
                const post = yield post_model_1.default.findById(postId);
                if (!post)
                    return null;
                const alreadyReviewed = post.reviews.some((review) => { var _a; return ((_a = review.userId) === null || _a === void 0 ? void 0 : _a.toString()) === userId; });
                if (alreadyReviewed) {
                    throw new Error('User has already submitted a review for this post'); // Prevent duplicate reviews per user/vendor pair.
                }
                // Add the new review
                post.reviews.push({ userId, userName, comment, rating, createdAt: new Date() });
                // Recalculate the ratings
                const totalReviews = post.reviews.length;
                const avgRating = post.reviews.reduce((acc, rev) => acc + rev.rating, 0) / totalReviews;
                post.ratings = { average: avgRating, count: totalReviews };
                post.updatedAt = new Date();
                yield post.save();
                return post.toObject();
            }
            catch (error) {
                console.error('Error updating post:', error);
                throw error;
            }
        });
    }
    countTotalPost() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield post_model_1.default.countDocuments();
        });
    }
}
exports.PostRepoMongo = PostRepoMongo;
