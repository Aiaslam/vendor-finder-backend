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
const post_1 = require("../../models/post");
class CreatePostService {
    constructor(postRepository) {
        this.postRepository = postRepository;
    }
    execute(postData) {
        return __awaiter(this, void 0, void 0, function* () {
            // Initialize the post with default ratings and reviews
            const post = new post_1.Post(null, postData.title, postData.description, postData.vendorId, postData.images, postData.priceRange, { average: 0, count: 0 }, // Default ratings
            [] // Default reviews
            );
            console.log('going to ritten post');
            return yield this.postRepository.createPost(post);
        });
    }
}
exports.default = CreatePostService;
