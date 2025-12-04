import { Elysia } from "elysia";
import { betterAuthPlugin } from "./http/plugins/better-auth";
import postRoutes from "./posts";

const PORT = process.env.PORT || 8000;
const app = new Elysia()
  .use(betterAuthPlugin)
  .get("/user", ({ user }) => user, {
    auth: true,
  })
  .post(
    "/logout",
    () => ({
      success: true,
      message: "Logged out successfully",
    }),
    {
      logout: true,
    }
  )
  .use(postRoutes)
  .listen(PORT);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
