"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// Schema definition
const PostSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    vendorId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Vendor',
        required: true,
    },
    images: {
        type: [String],
        default: [],
    },
    priceRange: {
        type: {
            min: { type: Number, required: true },
            max: { type: Number, required: true }
        },
        required: true
    },
    ratings: {
        average: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        count: {
            type: Number,
            default: 0,
        },
    },
    reviews: [
        {
            userId: {
                type: String,
                ref: 'User',
                required: true,
            },
            comment: {
                type: String,
                required: true,
                trim: true,
            },
            rating: {
                type: Number,
                required: true,
                min: 1,
                max: 5,
            },
            createdAt: {
                type: Date,
                default: Date.now,
            },
        },
    ],
}, {
    timestamps: true,
});
// Export model
const Post = (0, mongoose_1.model)('Post', PostSchema);
exports.default = Post;
