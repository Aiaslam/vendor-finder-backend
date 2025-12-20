
// import { IVendor } from "../DB/schema/vendor.model";
import { IVendor } from "../models/interfaces/Ivendor";
import { Vendor } from "../DB/schema/vendor.model";
import IvendorRepository from "./repoInterfaces/IvendorRepository";
class VendorRepoMongo implements IvendorRepository {
  async getVendorById(id: string): Promise<any> {
    try {
      return await Vendor.findById(id).exec();
    } catch (error) {
      console.error('Error retrieving vendor by ID:', error);
      throw error instanceof Error ? error : new Error('Error retrieving vendor by ID');
    }
  }

  async getVendorByEmail(email: string): Promise<any> {
    try {
      return await Vendor.findOne({ email }).exec();
    } catch (error) {
      console.error('Error retrieving vendor by email:', error);
      throw error instanceof Error ? error : new Error('Error retrieving vendor by email');
    }
  }

//   async getVendorByPhone(phone: string): Promise<any> {
//     try {
//       return await Vendor.findOne({ phone }).exec();
//     } catch (error) {
//       throw new Error('Error retrieving vendor by phone');
//     }
//   }

  async createVendor(vendor: IVendor): Promise<any> {
    try {
      const newVendor = new Vendor(vendor);
      return await newVendor.save();
    } catch (error) {
      console.error('Error creating new vendor:', error);
      throw error instanceof Error ? error : new Error('Error creating new vendor');
    }
  }

  async updateVendor(vendor: Partial<IVendor>): Promise<any> {
    try {
      return await Vendor.findByIdAndUpdate(vendor.id, { $set: vendor },  { new: true }).exec();
    } catch (error) {
      console.error('Error updating vendor:', error);
      throw error instanceof Error ? error : new Error('Error updating vendor');
    }     
  }
  async editVendor(vendorId:string,vendor: Partial<IVendor>): Promise<any> {
    try {
      return await Vendor.findByIdAndUpdate(vendorId, { $set: vendor },  { new: true }).exec();
    } catch (error) {
      console.error('Error editing vendor:', error);
      throw error instanceof Error ? error : new Error('Error updating vendor');
    }     
  }

  async findVendors(filters: any, page: number, limit: number): Promise<IVendor[]> {
    try {
      const skip = (page - 1) * limit;

      const query: any = { status: true };

      if (filters.category) query.category = filters.category;
      if (filters.location) query.location = filters.location;

      if (filters.minPrice && filters.maxPrice) {
        query["priceRange.min"] = { $lte: filters.maxPrice };
        query["priceRange.max"] = { $gte: filters.minPrice };
      }

      return Vendor.find(query).skip(skip).limit(limit);

    } catch (error) {
      console.error('Error while finding vendors:', error);
      throw error instanceof Error ? error : new Error('Error while finding vendors');
    }
  }

  async countVendors(filters: any): Promise<number> {
    try {
      const query: any = { isApproved: true };

      if (filters.category) query.category = filters.category;
      if (filters.location) query.location = filters.location;

      if (filters.minPrice && filters.maxPrice) {
        query["priceRange.min"] = { $lte: filters.maxPrice };
        query["priceRange.max"] = { $gte: filters.minPrice };
      }

      return Vendor.countDocuments(query);

    } catch (error) {
      console.error('Error while counting vendors:', error);
      throw error instanceof Error ? error : new Error('Error while counting vendors');
    }
  }

  async updateVendorStatus(id: string, status: string): Promise<any> {
    try {
      return await Vendor.findByIdAndUpdate(id, { status }, { new: true }).exec();
    } catch (error) {
      console.error('Error updating vendor status:', error);
      throw error instanceof Error ? error : new Error('Error updating vendor status');
    }
  }

  async updateBlock(id: string, isBlocked: boolean): Promise<any> {
    try {
      return await Vendor.findByIdAndUpdate(id, { isBlocked }, { new: true }).exec();
    } catch (error) {
      console.error('Error updating vendor block status:', error);
      throw error instanceof Error ? error : new Error('Error updating vendor block status');
    }
  }
  async getVendorsAwaitingApproval(): Promise<any>{
    try {
      return await Vendor.find({ status:'pending' }).exec(); 
    } catch (error) {
      console.error("Error fetching vendors awaiting approval:", error);
      throw error instanceof Error ? error : new Error('Error fetching vendors awaiting approval');
    }
}

async addReview(vendorId: string, userId: string,userName:string, comment: string, rating: number): Promise<IVendor|null> {
    try{
    console.log('vendorId,userId,comment,rating  from add review repository!!!!!!!!!!!!......',vendorId,userId,comment,rating);

    const vendor = await Vendor.findById(vendorId);
    if (!vendor) return null;

    const alreadyReviewed = vendor.reviews.some((review: any) => review.userId?.toString() === userId);
    if (alreadyReviewed) {
      throw new Error('User has already submitted a review for this post'); // Prevent duplicate reviews per user/vendor pair.
    }

    // Add the new review
    vendor.reviews.push({ userId, userName,comment, rating, createdAt: new Date() });

    // Recalculate the ratings
    const totalReviews = vendor.reviews.length;
    const avgRating =
      vendor.reviews.reduce((acc, rev) => acc + rev.rating, 0) / totalReviews;

    vendor.ratings = { average: avgRating, count: totalReviews };
    vendor.updatedAt = new Date();

     await vendor.save();
     return vendor.toObject() as IVendor
    }catch(error){
      console.error('Error updating vendor:', error);
      throw error;
    }
  }

}

export default VendorRepoMongo;

