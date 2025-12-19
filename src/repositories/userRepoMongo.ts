// import UserRepository from "../../../domain/repositories/UserRepository";
import User from "../DB/schema/user.model";
import IUserRepository from "./repoInterfaces/IuserRepository";
class UserRepoMongo implements IUserRepository {
    async getUserById(id: string): Promise<any> {
        try {
            return await User.findById(id).exec();
        } catch (error) {
            console.error('Error retrieving user by ID:', error);
            throw error instanceof Error ? error : new Error('Error retrieving user by ID');
        }
    }

    async getUserByEmail(email: string): Promise<any> {
        try {
            return await User.findOne({ email }).exec();
        } catch (error) {
            console.error('Error retrieving user by email:', error);
            throw error instanceof Error ? error : new Error('Error retrieving user by email');
        }
    }

    // async getUserByPhone(phone: string): Promise<any> {
    //     return await User.findOne({ phone }).exec();
    // }

    async createUser(user: any): Promise<any> {
        console.log('inside the create user repo');
        console.log('passed got email inside hte repo',user);

        const newUser = new User(user);
        console.log('newUser and also in repo itself', newUser);
    
        try {
            const savedUser = await newUser.save();
            console.log("await newUser.save()", savedUser);
            return savedUser;
        } catch (error) {
            console.error("Error while saving user:", error);
            throw error;
        }
    }
    

    async updateUser(userId: string, userData: any): Promise<any> {
        try {
            return await User.findByIdAndUpdate(userId, userData, { new: true }).exec();
        } catch (error) {
            console.error('Error updating user:', error);
            throw error instanceof Error ? error : new Error('Error updating user');
        }
    }
    async findUserByGoogleId(googleId: string): Promise<any | null>{
        try {
            return await User.findOne({ googleId }).exec();
        } catch (error) {
            console.error('Error finding user by Google ID:', error);
            throw error instanceof Error ? error : new Error('Error finding user by Google ID');
        }
    }
    async updateBlock(id: string, isBlocked: boolean): Promise<any> {
        try {
            return await User.findByIdAndUpdate(id, { isBlocked }, { new: true }).exec();
        } catch (error) {
            console.error('Error updating user block status:', error);
            throw error instanceof Error ? error : new Error('Error updating user block status');
        }
    }
}

export default UserRepoMongo;
