"use strict";
// import { IPost } from "./interfaces/Ipost";
// export class Post implements IPost {
//  id: string | null;
//   title: string;
//   description: string;
//   vendorId: string;
//   images: string[];
//   priceRange: {
//     min: number;
//     max: number;
//   };
//   ratings: {
//     average: number;
//     count: number;
//   };
//   reviews: {
//     userId: string;
//     comment: string;
//     rating: number;
//     createdAt: Date;
//   }[];
//   createdAt: Date;
//   updatedAt: Date;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Post = void 0;
class Post {
    constructor(id = null, title, description, vendorId, images, priceRange, ratings = { average: 0, count: 0 }, // Default ratings
    reviews = [], // Default reviews
    createdAt = new Date(), // Default to current date
    updatedAt = new Date() // Default to current date
    ) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.vendorId = vendorId;
        this.images = images;
        this.priceRange = priceRange;
        this.ratings = ratings;
        this.reviews = reviews;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
exports.Post = Post;
