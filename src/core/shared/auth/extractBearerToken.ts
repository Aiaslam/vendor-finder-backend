export function extractBearerToken(headerValue?: string | string[]): string {
  if (!headerValue) {
    throw new Error('Authorization header missing'); // Keep message simple for controller-level translation.
  }

  const rawHeader = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  const [scheme, token] = rawHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new Error('Bearer token required');
  }

  return token;
}


