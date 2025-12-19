import dotenv from 'dotenv';
import app from './app';
import connectDB from './DB/dbConfig';
dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        console.log(`Starting server on port ${PORT}...`);
        await connectDB();
        
        app.listen(PORT, () => {
            console.log(` Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error(' Failed to start the server:', error);
        process.exit(1);  
    }
};

process.on('uncaughtException', (err: Error) => {
    console.error('✗ Uncaught Exception:', err);
    process.exit(1);
});

process.on('unhandledRejection', (reason: unknown) => {
    console.error('✗ Unhandled Rejection:', reason);
    process.exit(1);
});

startServer();


  