import multer from 'multer';
import multerS3 from 'multer-s3';
// import s3 from '../config/awsConfig';
import s3 from '../../core/config/awsConfig';
import dotenv from 'dotenv';

dotenv.config();




const bucketName = process.env.S3_BUCKET_NAME;

export const upload = multer({
    storage: multerS3({
        s3,
        bucket: bucketName!,
        metadata: (req, file, cb) => {
            cb(null, { fieldName: file.fieldname });
        },
        key: (req, file, cb) => {
            cb(null, `posts/${Date.now().toString()}_${file.originalname}`);
        }
    })
});