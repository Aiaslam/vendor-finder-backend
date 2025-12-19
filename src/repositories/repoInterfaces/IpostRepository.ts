import { IPost } from "../../models/interfaces/Ipost"
import { Review } from "../../models/interfaces/Ipost"
interface IpostRepository{
    getPostById(id:string): Promise<IPost | null> 
    createPost(vendor:any): Promise<IPost>
    updatePost(id: string,vendorData:Partial<IPost>): Promise<IPost | null>
    getPostsByVendorId(vendorId:string): Promise<IPost[] | null> 
    deletePost(id:string):Promise<IPost | null>
    getPosts(page: number, limit: number): any
    countTotalPost():Promise<number>
    // addReview(postId: string, userId: string, userName:string,comment: string, rating: number): Promise<IPost |null>
}  
export default IpostRepository