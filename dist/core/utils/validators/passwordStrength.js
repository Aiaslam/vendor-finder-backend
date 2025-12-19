"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertStrongPassword = assertStrongPassword;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
function assertStrongPassword(password) {
    if (!PASSWORD_REGEX.test(password)) {
        // Keep validation human-readable but concise so controllers can reuse the same message.
        throw new Error('Password must be 8+ chars and include upper, lower, number, special.');
    }
}
