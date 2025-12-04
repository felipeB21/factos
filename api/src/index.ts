import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { betterAuthPlugin, OpenAPI } from "./http/plugins/better-auth";
import postRoutes from "./posts";
import { openapi } from "@elysiajs/openapi";

const PORT = process.env.PORT || 8000;
const app = new Elysia()

  .use(
    cors({
      origin: "http://localhost:3000",
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      credentials: true,
      allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Accept",
        "X-Requested-With",
      ],
    })
  )
  .use(
    openapi({
      documentation: {
        components: await OpenAPI.components,
        paths: await OpenAPI.getPaths(),
      },
    })
  )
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
