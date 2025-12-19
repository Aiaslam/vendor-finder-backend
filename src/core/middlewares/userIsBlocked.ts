import { Response, NextFunction } from 'express';
import { CustomRequest } from '../shared/types/custom';

// Middleware to check if the user is blocked
const checkIfBlocked = (req: CustomRequest, res: Response, next: NextFunction): void => {
    try {
        console.log('Checking if user is blocked...'); // Log entry point

        // Assuming user information is available in req.user
        const user = req.user as { id: string; isBlocked: boolean } | undefined;

        if (!user) {
            console.error('User information not found.'); // Log missing user info
            res.status(401).json({
                success: false,
                message: 'User information not found. Please authenticate.',
            });
            return;
        }

        console.log(`User found: ${user.id}, isBlocked: ${user.isBlocked}`); // Log user details

        // Check if the user is blocked
        if (user.isBlocked) {
            console.warn(`Access denied for user ${user.id}. User is blocked.`); // Log blocked user
            res.status(403).json({
                success: false,
                message: 'Access denied. Your account is blocked.',
            });
            return;
        }

        console.log(`User ${user.id} is not blocked. Proceeding to next middleware.`); // Log allowed user

        // If user is not blocked, proceed to the next middleware or route handler
        next();
    } catch (error) {
        console.error('Error occurred while checking user status:', error); // Log error details
        res.status(500).json({
            success: false,
            message: 'An error occurred while checking user status.',
            error: (error as Error).message,
        });
    }
};

export default checkIfBlocked;
