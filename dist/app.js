"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const passport_1 = __importDefault(require("passport"));
const body_parser_1 = __importDefault(require("body-parser"));
const logger_1 = __importDefault(require("./core/config/logger"));
const userPostRoutes_1 = __importDefault(require("./routes/userPostRoutes"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const vendorRoutes_1 = __importDefault(require("./routes/vendorRoutes"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_session_1 = __importDefault(require("express-session"));
// import setupGoogleOAuth from './infrastructure/services/authGoogleService';
// import UserRepository from './infrastructure/database/repositories/UserRepoMongo';
// import UserRepositoryImpl from './presentation/gateways/UserRepositoryImpl';
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, express_session_1.default)({
    secret: 'session-secret',
    resave: false,
    saveUninitialized: true,
}));
app.use(logger_1.default);
// const repo=new UserRepository()
// setupGoogleOAuth(new UserRepository());
app.use(passport_1.default.initialize());
app.use(passport_1.default.session());
app.use(body_parser_1.default.urlencoded({ extended: false }));
app.use(body_parser_1.default.json());
const ORIGIN = process.env.ORIGIN || 'http://localhost:5173';
const corsOptions = {
    origin: ORIGIN,
    credentials: true,
    optionsSuccessStatus: 200,
};
app.use((0, cors_1.default)(corsOptions));
app.use('/admin', adminRoutes_1.default);
app.use('/user/posts', userPostRoutes_1.default);
app.use('/user', userRoutes_1.default);
// app.use('/vendor/posts', vendorPostRoutes); 
app.use('/vendor', vendorRoutes_1.default);
exports.default = app;
