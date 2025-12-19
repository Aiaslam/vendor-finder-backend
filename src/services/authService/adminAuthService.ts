import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { IAdmin } from '../../models/interfaces/Iadmin';
export class AuthService {
  async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }

  async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  generateToken(admin: IAdmin): string {
    return jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET as string, {
      expiresIn: '1h',
    });
  }
}

export default AuthService;
