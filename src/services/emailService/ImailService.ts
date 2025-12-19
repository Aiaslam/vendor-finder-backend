export interface IMailService {
    sendApprovalEmail(to: string, vendorName: string): Promise<void>;
    sendRejectionEmail(to: string, vendorName: string): Promise<void>;
  }
  