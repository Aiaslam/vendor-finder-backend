import { User } from '../../models/user';
import UserRepository from '../../repositories/repoInterfaces/IuserRepository';

class GetUserByIdService {
    private userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    async execute(id: string): Promise<User | null> { 
        return await this.userRepository.getUserById(id);
    }
}

export default GetUserByIdService;
