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
exports.GetVendorPostService = void 0;
class GetVendorPostService {
    constructor(postRepository) {
        this.postRepository = postRepository;
    }
    execute(vendorId) {
        return __awaiter(this, void 0, void 0, function* () {
            const vendorPosts = yield this.postRepository.getPostsByVendorId(vendorId);
            console.log('this is the vendorPosts going to send to vendorPostservice:', vendorPosts);
            if (vendorPosts) {
                return vendorPosts;
            }
            else {
                return [];
            }
        });
    }
}
exports.GetVendorPostService = GetVendorPostService;
