import { Schema, model, Document,Types  } from 'mongoose';

interface Review {
    userId: string;
    userName:string;
    comment: string;
    createdAt: Date;
}


interface Post extends Document {
    title: string;
    description: string;
    vendorId: Types.ObjectId;
    images: string[];
    // priceRange: {
    //     min: number;
    //     max: number;
    // };
    // ratings: {
    //     average: number;
    //     count: number;
    // };
    reviews: Review[];
    createdAt: Date;
    updatedAt: Date;
}

// Schema definition
const PostSchema = new Schema<Post>(
    {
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
            type: Schema.Types.ObjectId,
            ref: 'Vendor',
            required: true,
        },
        images: {
            type: [String], 
            default: [],
        },
        
        
        // priceRange: {
        //     type: {
        //       min: { type: Number, required: true },
        //       max: { type: Number, required: true }
        //     },
        //     required: true
        //   },
        // ratings: {
        //     average: {
        //         type: Number,
        //         default: 0,
        //         min: 0,
        //         max: 5,
        //     },
        //     count: {
        //         type: Number,
        //         default: 0,
        //     },
        // },
        // reviews: [
        //     {
        //         userId: {
        //             type: String,
        //             ref: 'User',
        //             required: true,
        //         },
        //         userName: {
        //             type: String,
        //             default: 'Anonymous',
        //         },
        //         comment: {
        //             type: String,
        //             required: true,
        //             trim: true,
        //         },
        //         rating: {
        //             type: Number,
        //             required: true,
        //             min: 1,
        //             max: 5,
        //         },
        //         createdAt: {
        //             type: Date,
        //             default: Date.now,
        //         },
        //     },
        // ],
    },
    {
        timestamps: true, 
    }
);

// Export model
const Post = model<Post>('Post', PostSchema);

export default Post;




