import { Response, NextFunction } from 'express';
import { CustomRequest } from '../shared/types/vendor/vendor';

// Middleware to check if the vendor is blocked
const checkIfVendorBlocked = (req: CustomRequest, res: Response, next: NextFunction): void => {
    try {
        console.log('Checking if vendor is blocked...'); // Log entry point

        // Assuming vendor information is available in req.vendor
        const vendor = req.vendor as { id: string; isBlocked: boolean } | undefined;

        if (!vendor) {
            console.error('Vendor information not found.'); // Log missing vendor info
            res.status(401).json({
                success: false,
                message: 'Vendor information not found. Please authenticate.',
            });
            return;
        }

        console.log(`Vendor found: ${vendor.id}, isBlocked: ${vendor.isBlocked}`); // Log vendor details

        // Check if the vendor is blocked
        if (vendor.isBlocked) {
            console.warn(`Access denied for vendor ${vendor.id}. Vendor is blocked.`); // Log blocked vendor
            res.status(403).json({
                success: false,
                message: 'Access denied. Your account is blocked.',
            });
            return;
        }

        console.log(`Vendor ${vendor.id} is not blocked. Proceeding to next middleware.`); // Log allowed vendor

        // If vendor is not blocked, proceed to the next middleware or route handler
        next();
    } catch (error) {
        console.error('Error occurred while checking vendor status:', error); // Log error details
        res.status(500).json({
            success: false,
            message: 'An error occurred while checking vendor status.',
            error: (error as Error).message,
        });
    }
};

export default checkIfVendorBlocked;
