function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable: ${name}. ` +
      `Add it to your .env file (locally) or GitHub Secrets/Variables (CI).`
    );
  }
  return value;
}

export const users = {
  standard: { username: required('STANDARD_USER'), password: required('SAUCE_PASSWORD') },
  locked:   { username: required('LOCKED_USER'),   password: required('SAUCE_PASSWORD') },
};