// import IpostRepository from "./repoInterfaces/IpostRepository";
// // import { IPost } from "../../models/interfaces/Ipost"
// // import { IPost } from "../models/interfaces/Ipost"
// import  IPost from '../DB/schema/post.model';
// import Post from "../DB/schema/post.model";
// // Assuming you have a Mongoose model for posts

// class PostRepository implements IpostRepository {


//     async getPostById(id: string): Promise<any> {
//         try {
//             const post = await Post.findById(id).exec();
//             return post ? (post.toObject() as IPost)  : null;
//         } catch (error) {
//             console.error("Error fetching post by ID:", error);
//             throw new Error("Failed to fetch post by ID.");
//         }
//     }

//     async createPost(postData: any): Promise<any> {
//         try {
//             const newPost = new Post(postData);
//             const savedPost = await newPost.save();
//             return savedPost.toObject();
//         } catch (error) {
//             console.error("Error creating post:", error);
//             throw new Error("Failed to create post.");
//         }
//     }

//     async updatePost(postData: Partial<Post>): Promise<any> {
//         try {
//             if (!postData.id) {
//                 throw new Error("Post ID is required for update.");
//             }

//             const updatedPost = await Post.findByIdAndUpdate(
//                 postData.id,
//                 { $set: postData },
//                 { new: true }
//             ).exec();

//             return updatedPost ? updatedPost.toObject() : null;
//         } catch (error) {
//             console.error("Error updating post:", error);
//             throw new Error("Failed to update post.");
//         }
//     }
// }

// export default PostRepository;





import { IPost } from '../models/interfaces/Ipost';
import PostModel from '../DB/schema/post.model'; // Assuming this is the correct path to your Mongoose schema
import IpostRepository from './repoInterfaces/IpostRepository';
import { Types } from "mongoose";
export class PostRepoMongo implements IpostRepository {

  // Get post by ID
  async getPostById(id: string): Promise<IPost | null> {
    try {
      const post = await PostModel.findById(id).exec();
      return post ? (post.toObject() as IPost) : null;
    } catch (error) {
      console.error('Error fetching post by ID:', error);
      throw error;
    }
  }

  // Create a new post
  async createPost(post: any): Promise<IPost> {
    try {
      const newPost = new PostModel(post);
      const savedPost = await newPost.save();
      return savedPost.toObject() as IPost;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  }

  // Update an existing post
  async updatePost(id:string,postData: Partial<IPost>): Promise<IPost | null> {
    try {
      const updatedPost = await PostModel.findByIdAndUpdate(
        id,
        postData,
        { new: true } // Return the updated document
      ).exec();
      return updatedPost ? (updatedPost.toObject() as IPost) : null;
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  }
  async getPostsByVendorId(vendorId: string): Promise<IPost[]> {
    try {
      const posts = await PostModel.find({ vendorId }).exec();
      return posts.map(post => post.toObject() as IPost);
    } catch (error) {
      console.error('Error fetching posts by vendor ID:', error);
      throw error;
    }
  }

  async deletePost(id:string): Promise<IPost | null> {
    try {
      console.log('inside the delete post repository!!!!!!!!!!!!');
      
      console.log('post id in deletepost repository',id);
      
      const deletedPost = await PostModel.findByIdAndDelete(id).exec();
     
      return deletedPost ? (deletedPost.toObject() as IPost) : null;
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  }

  async getPosts(page:number,limit:number) {
    try{
      console.log('sucessfully reached the repository of post ')
      const skip=(page - 1)*limit;
    const posts= await PostModel.find({})
        .skip(skip)
        .limit(limit);
        console.log('this is the post going send from repository and newwwwwwww',posts)
        return posts;

    }catch(error){
      console.error('Error updating post:', error);
      throw error;
    }
  }

  // async addReview(postId: string, userId: string,userName:string, comment: string, rating: number): Promise<IPost|null> {
  //   try{
  //   console.log('postId,userId,comment,rating  from add review repository!!!!!!!!!!!!......',postId,userId,comment,rating);

  //   const post = await PostModel.findById(postId);
  //   if (!post) return null;

  //   const alreadyReviewed = post.reviews.some((review: any) => review.userId?.toString() === userId);
  //   if (alreadyReviewed) {
  //     throw new Error('User has already submitted a review for this post'); // Prevent duplicate reviews per user/vendor pair.
  //   }

  //   // Add the new review
  //   post.reviews.push({ userId, userName,comment, rating, createdAt: new Date() });

  //   // Recalculate the ratings
  //   const totalReviews = post.reviews.length;
  //   const avgRating =
  //     post.reviews.reduce((acc, rev) => acc + rev.rating, 0) / totalReviews;

  //   post.ratings = { average: avgRating, count: totalReviews };
  //   post.updatedAt = new Date();

  //    await post.save();
  //    return post.toObject() as IPost
  //   }catch(error){
  //     console.error('Error updating post:', error);
  //     throw error;
  //   }
  // }
  async countTotalPost():Promise<number>{
    return await PostModel.countDocuments()
  }
  
}

