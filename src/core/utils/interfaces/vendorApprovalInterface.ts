export interface IVendorApproval {
    vendorId: string;
    isApproved: boolean;
    approvalDate?: Date;
    rejectionReason?: string;
  }
  