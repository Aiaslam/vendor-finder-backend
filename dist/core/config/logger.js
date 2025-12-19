"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const morgan_1 = __importDefault(require("morgan"));
const rotating_file_stream_1 = require("rotating-file-stream");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const logDirectory = path_1.default.join(__dirname, '../logs');
if (!fs_1.default.existsSync(logDirectory)) {
    fs_1.default.mkdirSync(logDirectory);
}
const accessLogStream = (0, rotating_file_stream_1.createStream)('access.log', {
    interval: '1d', // Rotate daily
    path: logDirectory,
    maxFiles: 7, // Retain logs for 7 days
    compress: 'gzip', // Optional: compress older logs
});
const stream = {
    write: (message) => {
        accessLogStream.write(message);
    },
};
const logger = (0, morgan_1.default)('combined', { stream });
exports.default = logger;
