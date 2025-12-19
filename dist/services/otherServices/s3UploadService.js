"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const multer_s3_1 = __importDefault(require("multer-s3"));
// import s3 from '../config/awsConfig';
const awsConfig_1 = __importDefault(require("../../core/config/awsConfig"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const bucketName = process.env.S3_BUCKET_NAME;
exports.upload = (0, multer_1.default)({
    storage: (0, multer_s3_1.default)({
        s3: awsConfig_1.default,
        bucket: bucketName,
        metadata: (req, file, cb) => {
            cb(null, { fieldName: file.fieldname });
        },
        key: (req, file, cb) => {
            cb(null, `posts/${Date.now().toString()}_${file.originalname}`);
        }
    })
});
