// import { User } from '../../../domain/entities/User';
// import UserRepository from '../../../domain/repositories/UserRepository';
import { Schema, model, Document,Types  } from 'mongoose';

import { Post } from '../../models/post';
import PostRepository from '../../repositories/repoInterfaces/IpostRepository';
class CreatePostService {
    private postRepository: PostRepository;

    constructor(postRepository: PostRepository) {
        this.postRepository = postRepository;
    }

    async execute(postData: { 
        title: string; 
        description: string; 
        vendorId: Types.ObjectId; 
        images: string[]; 
        // priceRange: { min: number; max: number }; 
      }): Promise<Post> {
        const post = new Post(
          null, 
          postData.title, 
          postData.description, 
          postData.vendorId, 
          postData.images, 
          // postData.priceRange, 
          // { average: 0, count: 0 }, // Default ratings
          // [] // Default reviews
        );
      console.log('going to ritten post');
      
        return await this.postRepository.createPost(post);
      }
}

export default CreatePostService;
