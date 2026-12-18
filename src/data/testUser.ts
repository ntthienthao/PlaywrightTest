function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Set it in config/environments/<env>.env or in the CI secrets.`);
  }
  return value;
}

/** Existing account on the site, used by login and checkout tests. */
export const testUser = {
  get email() { return requireEnv('TEST_USER_EMAIL'); },
  get password() { return requireEnv('TEST_USER_PASSWORD'); },
};
