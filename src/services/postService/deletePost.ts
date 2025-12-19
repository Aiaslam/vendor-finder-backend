
import PostRepository from '../../repositories/repoInterfaces/IpostRepository';



import { Post } from '../../models/post';

class DeletePostService{
    private postRepository: PostRepository;
    constructor(postRepository: PostRepository){
         this.postRepository=postRepository
    }

    async execute(postId: string): Promise<Post | null> {
        console.log('inside deletepost in service', postId);
        console.log('postRepository instance:', this.postRepository); // Debugging line
        const result = await this.postRepository.deletePost(postId);
        console.log('result in service:', result);
        return result;
    }
}


export default DeletePostService;