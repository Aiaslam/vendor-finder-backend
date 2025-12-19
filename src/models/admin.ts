import { IAdmin } from "./interfaces/Iadmin";
export class Admin implements IAdmin {
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;

  constructor(id: string, name: string, email: string, password: string, role: string = 'admin') {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
  }
}
