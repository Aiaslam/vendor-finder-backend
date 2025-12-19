import express from 'express';
import cors from 'cors';
import passport from 'passport';
import bodyParser from 'body-parser';
import logger from './core/config/logger';
import vendorPostRoutes from './routes/vendorPostRoutes';0
import userPostRoutes from './routes/userPostRoutes';
import adminRoutes from './routes/adminRoutes';
import userRoutes from './routes/userRoutes';
import vendorRoutes from './routes/vendorRoutes';
import dotenv from 'dotenv';
import session from 'express-session';
import { errorHandler, notFoundHandler } from './core/middlewares/errorHandler';

dotenv.config();

const app = express();
app.use(session({
  secret: process.env.SESSION_SECRET || 'session-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  },
}));
app.use(logger);

app.use(passport.initialize());
app.use(passport.session());

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

const ORIGIN = process.env.ORIGIN || 'http://localhost:5173';
const corsOptions = {
  origin: ORIGIN,
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));



// Routes
app.use('/admin', adminRoutes);
app.use('/user/posts', userPostRoutes); 
app.use('/user', userRoutes);
app.use('/vendor/posts', vendorPostRoutes); 
app.use('/vendor', vendorRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
