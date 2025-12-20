// // import { User } from '../../../domain/entities/User';
// // import UserRepository from '../../../domain/repositories/UserRepository';
// import { Schema, model, Document,Types  } from 'mongoose';

// // import { Post } from '../../models/post';
// import PostRepository from '../../repositories/repoInterfaces/IpostRepository';
// class addReviewToPost {
//     private postRepository: PostRepository;

//     constructor(postRepository: PostRepository) {
//         this.postRepository = postRepository;
//     }

//     async execute(postId: string, userId: string,userName:string, comment: string, rating: number) {
//         console.log('postId,userId,comment,rating  from add review service......',postId,userId,comment,rating);
        
//         // Initialize the post with default ratings and reviews
//         if (rating < 1 || rating > 5) {
//             throw new Error("Rating must be between 1 and 5");
//           }
//           return await this.postRepository.addReview(postId, userId,userName, comment, rating);
//         } }


// export default addReviewToPost;
