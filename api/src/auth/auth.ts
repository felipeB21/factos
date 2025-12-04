import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { client, db } from "../db";
import { username } from "better-auth/plugins";

export const auth = betterAuth({
  basePath: "/auth",
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  advanced: {
    disableCSRFCheck: true,
  },
  user: {
    additionalFields: {
      username: { type: "string", required: true },
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  plugins: [username()],
});
