const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export function assertStrongPassword(password: string): void {
  if (!PASSWORD_REGEX.test(password)) {
    throw new Error('Password must be 8+ chars and include upper, lower, number, special.');
  }
}


