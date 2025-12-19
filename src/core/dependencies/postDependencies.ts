
import { PostRepoMongo } from "../../repositories/postRepository";
import CreatePostService from "../../services/postService/createPost";
import DeletePostService from "../../services/postService/deletePost";
import GetVendorByIdService from "../../services/vendorService/getVendorById";
import UpdatePostService from "../../services/postService/updatePost";
import { GetVendorPostService } from "../../services/postService/getVendorPost";
import { DisplayPostService } from "../../services/postService/displayPostToUser";
import PostController from "../../controllers/postController";
import { GetPostByIdService } from "../../services/postService/getPostById";
import {upload} from "../../services/otherServices/s3UploadService"
// import AddReviewToPost from "../../services/postService/addReview";
class DIPostContainer {
    private instances: Map<string, any>;
  
    constructor() {
        this.instances = new Map();
    }
  
    setup() {
        // Repositories - set first
        const postRepository = new PostRepoMongo();
        this.instances.set('postRepository', postRepository);
        
        // Services - set after repositories
        const createPostService = new CreatePostService(postRepository);
        const deletePostService = new DeletePostService(postRepository);
        const displayPostService = new DisplayPostService(postRepository);
        const updatePostService = new UpdatePostService(postRepository);
        const getVendorPostService = new GetVendorPostService(postRepository);
        const getPostByIdService = new GetPostByIdService(postRepository);
        // const addReviewToPost = new AddReviewToPost(postRepository);

        this.instances.set('CreatePostService', createPostService);
        this.instances.set('DeletePostService', deletePostService);
        this.instances.set('DisplayPostService', displayPostService);
        this.instances.set('updatePostService', updatePostService);
        this.instances.set('GetVendorPostService', getVendorPostService);
        this.instances.set('GetPostByIdService', getPostByIdService);
        // this.instances.set('AddReviewToPost', addReviewToPost);

        // Controller - set after all services
        this.instances.set('PostController', new PostController(
          createPostService,
          deletePostService,
          displayPostService,
          updatePostService,
          getVendorPostService,
          getPostByIdService,
        //   addReviewToPost
        ));
    }
  
    get<T>(name: string): T {
        return this.instances.get(name);
    }
  }
  
  export default  DIPostContainer;
  

