import mongoose, { Document, Model, Schema } from 'mongoose';

interface IAdmin extends Document {
  name: string;
  email: string;
  password: string;
  role: string;
}

const adminSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' },
});

const Admin: Model<IAdmin> = mongoose.model<IAdmin>('Admin', adminSchema);

export default Admin;
