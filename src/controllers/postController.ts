


import { Request, Response } from 'express';
import { isErrorWithMessage } from '../core/utils/errorUtl/errorutls';
import CreatePostService from '../services/postService/createPost';
import DeletePostService from '../services/postService/deletePost';
import updatePostService from '../services/postService/updatePost';
import { GetVendorPostService } from '../services/postService/getVendorPost';
import { DisplayPostService } from '../services/postService/displayPostToUser';
import { GetPostByIdService } from '../services/postService/getPostById';
// import AddReviewToPost from '../services/postService/addReview';
// DisplayPostService
class PostController {
  private createPostService: CreatePostService;
  private deletePostService: DeletePostService;
  private displayPostService: DisplayPostService;
  private updatePostService: updatePostService;
  private getVendorPostService: GetVendorPostService;
  private getPostByIdService: GetPostByIdService;
  // private addReviewToPost: AddReviewToPost;

  constructor(
    createPostService: CreatePostService,
    deletePostService: DeletePostService,
    displayPostService:DisplayPostService,

    updatePostService: updatePostService,
    getVendorPostService: GetVendorPostService,
    getPostByIdService: GetPostByIdService,
    // addReviewToPost: AddReviewToPost

  ) {
    this.createPostService = createPostService;
    this.deletePostService = deletePostService;
    this.displayPostService=displayPostService

    this.updatePostService = updatePostService;
    this.getVendorPostService = getVendorPostService;
    this.getPostByIdService= getPostByIdService;
    // this.addReviewToPost= addReviewToPost;

  }

  async createPost(req: Request, res: Response): Promise<void> {
    console.log('Inside the createPost controller');

    try {
      const { title, description } = req.body;
      const vendorId = req.body.vendorId;
      console.log('Extracted fields:', { title, description, vendorId });

      const images = req.files as (Express.Multer.File & { location?: string })[] | undefined;

      if (!title || !description || !vendorId || !images || images.length === 0) {
        console.log('Missing required fields or images');
        res.status(400).json({ error: 'Missing required fields or images' });
        return;
      }

      // const parsedPriceRange = typeof priceRange === 'string' ? JSON.parse(priceRange) : priceRange;
      const imageUrls = images.map((file) => file.location).filter((url): url is string => url !== undefined);

      const post = await this.createPostService.execute({
        title,
        description,
        vendorId,
        images: imageUrls
      });
      res.status(201).json({ post });
    } catch (error) {
      if (isErrorWithMessage(error)) {
        console.error('Error occurred:', error.message);
        res.status(400).json({ error: error.message });
      } else {
        console.error('An unknown error occurred:', error);
        res.status(500).json({ error: 'An unknown error occurred' });
      }
    }
  }

  async getVendorPost(req: Request, res: Response): Promise<void> {
    const vendorId = req.params.id;

    try {
      const posts = await this.getVendorPostService.execute(vendorId);
      res.status(200).json(posts);
    } catch (error) {
      if (isErrorWithMessage(error)) {
        console.error('Error occurred:', error.message);
        res.status(400).json({ error: error.message });
      } else {
        console.error('An unknown error occurred:', error);
        res.status(500).json({ error: 'An unknown error occurred' });
      }
    }
  }

  async updateVendorPost(req: Request, res: Response): Promise<void> {
    const postId = req.params.id;
    const postData = req.body;

    try {
      const updatedPost = await this.updatePostService.execute(postId, postData);
      res.status(200).json(updatedPost);
    } catch (error) {
      if (isErrorWithMessage(error)) {
        console.error('Error occurred:', error.message);
        res.status(400).json({ error: error.message });
      } else {
        console.error('An unknown error occurred:', error);
        res.status(500).json({ error: 'An unknown error occurred' });
      }
    }
  }

  async deleteVendorPost(req: Request, res: Response): Promise<void> {
    const postId = req.params.id;

    try {
      const deletedPost = await this.deletePostService.execute(postId);
      res.status(200).json(deletedPost);
    } catch (error) {
      if (isErrorWithMessage(error)) {
        console.error('Error occurred:', error.message);
        res.status(400).json({ error: error.message });
      } else {
        console.error('An unknown error occurred:', error);
        res.status(500).json({ error: 'An unknown error occurred' });
      }
    }
  }

  async displayPosts(req: Request, res: Response) {
    const { page = 1, limit = 10 } = req.query;
   console.log('inside the displaypost in controller')
   console.log('req.query:', page,  limit)

    try {
        const result = await this.displayPostService.execute(
            Number(page),
            Number(limit)
        );
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch posts', error });
    }
  }

  async getPostById(req: Request, res: Response): Promise<void> {
    const postId = req.params.id;

    try {
      const posts = await this.getPostByIdService.execute(postId);
      res.status(200).json(posts);
    } catch (error) {
      if (isErrorWithMessage(error)) {
        console.error('Error occurred:', error.message);
        res.status(400).json({ error: error.message });
      } else {
        console.error('An unknown error occurred:', error);
        res.status(500).json({ error: 'An unknown error occurred' });
      }
    }
  }
   
  // async addReview(req: Request, res: Response): Promise<void> {
  //   try {
  //     const { id } = req.params;
  //     const { userId, comment, userName, rating } = req.body;

  //     // Validation
  //     if (!id) {
  //       res.status(400).json({ success: false, error: { message: 'Post ID is required', code: 'MISSING_POST_ID' } });
  //       return;
  //     }

  //     if (!userId || !comment || !rating) {
  //       res.status(400).json({ success: false, error: { message: 'userId, comment, and rating are required', code: 'MISSING_FIELDS' } });
  //       return;
  //     }

  //     if (typeof rating !== 'number' || rating < 1 || rating > 5) {
  //       res.status(400).json({ success: false, error: { message: 'Rating must be a number between 1 and 5', code: 'INVALID_RATING' } });
  //       return;
  //     }

  //     const updatedPost = await this.addReviewToPost.execute(id, userId, userName || 'Anonymous', comment, rating);
      
  //     if (!updatedPost) {
  //       res.status(404).json({ success: false, error: { message: 'Post not found', code: 'POST_NOT_FOUND' } });
  //       return;
  //     }

  //     res.status(201).json({ success: true, post: updatedPost });
  //   } catch (error) {
  //     // Let the global error handler deal with it, but ensure we don't send multiple responses
  //     if (!res.headersSent) {
  //       if (isErrorWithMessage(error)) {
  //         const statusCode = error.message.includes('already submitted') ? 409 : 400;
  //         res.status(statusCode).json({ 
  //           success: false, 
  //           error: { 
  //             message: error.message, 
  //             code: error.message.includes('already submitted') ? 'DUPLICATE_REVIEW' : 'REVIEW_ERROR' 
  //           } 
  //         });
  //       } else {
  //         res.status(500).json({ success: false, error: { message: 'An unknown error occurred', code: 'INTERNAL_ERROR' } });
  //       }
  //     }
  //   }
  // }

}

export default PostController;
