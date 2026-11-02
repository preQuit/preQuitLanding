const DEFAULT_APP_URL = 'http://localhost:3000';

const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? DEFAULT_APP_URL).replace(/\/+$/, '');

export const appLinks = {
  signUp: `${appUrl}/sign-up`,
  signIn: `${appUrl}/sign-in`,
} as const;

export default appLinks;
