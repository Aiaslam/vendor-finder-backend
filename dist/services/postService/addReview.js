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
class addReviewToPost {
    constructor(postRepository) {
        this.postRepository = postRepository;
    }
    execute(postId, userId, userName, comment, rating) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('postId,userId,comment,rating  from add review service......', postId, userId, comment, rating);
            // Initialize the post with default ratings and reviews
            if (rating < 1 || rating > 5) {
                throw new Error("Rating must be between 1 and 5");
            }
            return yield this.postRepository.addReview(postId, userId, userName, comment, rating);
        });
    }
}
exports.default = addReviewToPost;
