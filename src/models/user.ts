import { IUser } from "./interfaces/Iuser";

export class User implements IUser {
  id: string | null;
  name: string;
  email: string;
  password: string;
  role: string;
  isBlocked: boolean; // Added isBlocked field

  constructor(
    id: string | null,
    name: string,
    email: string,
    password: string,
    role: string,
    isBlocked: boolean = false, // Include isBlocked with a default value
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.isBlocked = isBlocked; // Initialize isBlocked
  }
}
