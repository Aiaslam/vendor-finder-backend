
import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import { IAdmin } from '../../models/interfaces/Iadmin';
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import { Post } from '../../models/post';
import PostRepository from '../../repositories/repoInterfaces/IpostRepository';
import AuthService from '../authService/adminAuthService';
import { IPost } from '../../models/interfaces/Ipost';

export class GetPostByIdService {
  constructor(private postRepository: PostRepository) {}

  async execute(postId:string): Promise<IPost | string> {

    const Post = await this.postRepository.getPostById(postId);
    console.log('this is the Posts going to send to Postservice:',Post);
    
        
if(Post){
    return Post
}else{
    return ''
}

  }
}
