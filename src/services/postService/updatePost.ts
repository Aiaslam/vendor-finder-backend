
import PostRepository from '../../repositories/repoInterfaces/IpostRepository';



import { Post } from '../../models/post';

class UpdatePostService{
    private postRepository: PostRepository;
    constructor(postRepository: PostRepository){
         this.postRepository=postRepository
    }

    async execute(postId: string, postData: Post): Promise<Post|null>{
       return await this.postRepository.updatePost(postId,postData)
    }
}


export default UpdatePostService;