import { Elysia, t } from "elysia";
import {
  addComment,
  createPost,
  deletePost,
  getPostById,
  getPosts,
  postOfTheDay,
  toggleLike,
} from "./handlers";

const postRoutes = new Elysia({ prefix: "/posts" })
  .get("/", () => getPosts())
  .get("/:id", ({ params: { id } }) => getPostById(id))
  .get("/day", () => postOfTheDay())
  .post("/", ({ body, request }) => createPost(body, request.headers), {
    body: t.Object({
      content: t.String(),
    }),
  })
  .delete("/:id", ({ params: { id }, request }) =>
    deletePost(id, request.headers)
  )
  .post("/:id/like", ({ params: { id }, request }) =>
    toggleLike(id, request.headers)
  )
  .post(
    "/:id/comment",
    async ({ params: { id }, body, request }) =>
      addComment(id, body.content, request.headers),
    {
      body: t.Object({
        content: t.String(),
      }),
    }
  );

export default postRoutes;
