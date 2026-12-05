import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET ?? process.env.BETTER_AUTH_SECRET,
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.string().trim().email(),
            password: z.string().min(1),
          })
          .safeParse(credentials);

        if (!parsedCredentials.success) return null;

        const email = process.env.AUTH_EMAIL?.trim().toLowerCase();
        const passwordHash = process.env.AUTH_PASSWORD_HASH?.trim();

        if (!email || !passwordHash) {
          throw new Error('AUTH_EMAIL and AUTH_PASSWORD_HASH must be configured.');
        }

        if (!z.string().email().safeParse(email).success) {
          throw new Error('AUTH_EMAIL must be a valid email address.');
        }

        if (!/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(passwordHash)) {
          throw new Error('AUTH_PASSWORD_HASH must contain a valid bcrypt hash.');
        }

        const passwordMatches = await bcrypt.compare(
          parsedCredentials.data.password,
          passwordHash,
        );
        if (
          !passwordMatches ||
          parsedCredentials.data.email.toLowerCase() !== email
        ) {
          return null;
        }

        return {
          id: 'ward-administrator',
          name: process.env.AUTH_NAME?.trim() || 'Ward administrator',
          email,
        };
      },
    }),
  ],
});

