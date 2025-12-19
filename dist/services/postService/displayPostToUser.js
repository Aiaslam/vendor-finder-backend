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
exports.DisplayPostService = void 0;
class DisplayPostService {
    constructor(postRepository) {
        this.postRepository = postRepository;
    }
    execute(page, limit) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('as per the request from post controlller i had reached the display post service ');
            const posts = yield this.postRepository.getPosts(page, limit);
            const totalPosts = yield this.postRepository.countTotalPost();
            const totalPages = Math.ceil(totalPosts / limit);
            console.log('this is the posts going to send to displayPostservice:', posts);
            if (posts) {
                return {
                    posts,
                    totalPages,
                    currentPage: page,
                };
            }
            else {
                console.log('because of there is no post i am going to send a empty array from the sisplaypost sevice else side');
                return [];
            }
        });
    }
}
exports.DisplayPostService = DisplayPostService;
