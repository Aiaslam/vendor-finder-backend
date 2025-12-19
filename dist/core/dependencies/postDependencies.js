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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const postRepository_1 = require("../../repositories/postRepository");
const createPost_1 = __importDefault(require("../../services/postService/createPost"));
const deletePost_1 = __importDefault(require("../../services/postService/deletePost"));
const updatePost_1 = __importDefault(require("../../services/postService/updatePost"));
const getVendorPost_1 = require("../../services/postService/getVendorPost");
const displayPostToUser_1 = require("../../services/postService/displayPostToUser");
const postController_1 = __importDefault(require("../../controllers/postController"));
const getPostById_1 = require("../../services/postService/getPostById");
const addReview_1 = __importDefault(require("../../services/postService/addReview"));
class DIPostContainer {
    constructor() {
        this.instances = new Map();
    }
    setup() {
        return __awaiter(this, void 0, void 0, function* () {
            // Repositories
            this.instances.set('postRepository', new postRepository_1.PostRepoMongo());
            // Services
            this.instances.set('CreatePostService', new createPost_1.default(this.get('postRepository')));
            this.instances.set('DeletePostService', new deletePost_1.default(this.get('postRepository')));
            this.instances.set('DisplayPostService', new displayPostToUser_1.DisplayPostService(this.get('postRepository')));
            this.instances.set('updatePostService', new updatePost_1.default(this.get('postRepository')));
            this.instances.set('GetVendorPostService', new getVendorPost_1.GetVendorPostService(this.get('postRepository')));
            this.instances.set('GetPostByIdService', new getPostById_1.GetPostByIdService(this.get('postRepository')));
            this.instances.set('AddReviewToPost', new addReview_1.default(this.get('postRepository')));
            // Controller
            this.instances.set('PostController', new postController_1.default(this.get('CreatePostService'), this.get('DeletePostService'), this.get('DisplayPostService'), this.get('updatePostService'), this.get('GetVendorPostService'), this.get('GetPostByIdService'), this.get('AddReviewToPost')));
        });
    }
    get(name) {
        return this.instances.get(name);
    }
}
exports.default = DIPostContainer;
