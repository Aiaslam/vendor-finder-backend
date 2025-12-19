import {Types } from 'mongoose';

export interface Review {
    userId: string;
    userName: string;
    comment: string;
    rating: number;
    createdAt: Date;
}


export interface IPost {
    id:string |null;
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
    // reviews: Review[];
    createdAt: Date;
    updatedAt: Date;
}

