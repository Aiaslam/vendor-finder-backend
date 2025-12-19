import morgan, { StreamOptions } from 'morgan';
import { createStream } from 'rotating-file-stream';
import path from 'path';
import fs from 'fs';

const logDirectory = path.join(__dirname, '../logs');

if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory);
}

const accessLogStream = createStream('access.log', {
    interval: '1d', // Rotate daily
    path: logDirectory,
    maxFiles: 7, // Retain logs for 7 days
    compress: 'gzip', // Optional: compress older logs
  });

const stream: StreamOptions = {
  write: (message: string) => {
    accessLogStream.write(message);
  },
};

const logger = morgan('combined', { stream });

export default logger;
