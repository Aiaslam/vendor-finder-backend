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

//   constructor(
//     id: string | null,
//     title: string,
//     description: string,
//     vendorId: string,
//     images: string[],
//     priceRange: { min: number; max: number },
//     ratings: { average: number; count: number },
//     reviews: { userId: string; comment: string; rating: number; createdAt: Date }[],
//     createdAt: Date,
//     updatedAt: Date
//   ) {
//     this.id = id;
//     this.title = title;
//     this.description = description;
//     this.vendorId = vendorId;
//     this.images = images;
//     this.priceRange = priceRange;
//     this.ratings = ratings;
//     this.reviews = reviews;
//     this.createdAt = createdAt;
//     this.updatedAt = updatedAt;
//   }
// }
import { Schema, model, Document,Types  } from 'mongoose';

import { IPost } from "./interfaces/Ipost";

export class Post implements IPost {
  id: string | null;
  title: string;
  description: string;
  vendorId: Types.ObjectId;
  images: string[];
  // priceRange: {   
  //   min: number;
  //   max: number;
  // };
  // ratings: {
  //   average: number;
  //   count: number;
  // };
  // reviews: {
  //   userId: string;
  //   userName:string;
  //   comment: string;
  //   rating: number;
  //   createdAt: Date;
  // }[];
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string | null = null,
    title: string,
    description: string,
    vendorId: Types.ObjectId,
    images: string[],
    // priceRange: { min: number; max: number },
    // ratings: { average: number; count: number } = { average: 0, count: 0 }, // Default ratings
    // reviews: { userId: string; userName:string; comment: string; rating: number; createdAt: Date }[] = [], // Default reviews
     createdAt: Date = new Date(), // Default to current date
    updatedAt: Date = new Date() // Default to current date
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.vendorId = vendorId;
    this.images = images;
    // this.priceRange = priceRange;
    // this.ratings = ratings;
    // this.reviews = reviews;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
