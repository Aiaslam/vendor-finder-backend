import { Schema, model, Document,Types  } from 'mongoose';
import PostRepository from '../../repositories/repoInterfaces/IpostRepository';
import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";

class AddReviewToVendor {
    private vendorRepository: IvendorRepository;

    constructor(vendorRepository: IvendorRepository) {
        this.vendorRepository = vendorRepository;
    }

    async execute(vendortId: string, userId: string,userName:string, comment: string, rating: number) {
        console.log('vendortId,userId,comment,rating  from add review service......',vendortId,userId,comment,rating);
        
        // Initialize the vendor with default ratings and reviews
        if (rating < 1 || rating > 5) {
            throw new Error("Rating must be between 1 and 5");
          }
          return await this.vendorRepository.addReview(vendortId, userId,userName, comment, rating);
        } }


export default AddReviewToVendor;
