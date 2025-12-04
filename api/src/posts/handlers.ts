import { NotFoundError } from "elysia";
import { auth } from "../auth/auth";
import { Posts } from "../models/post";
import { ObjectId } from "mongodb";
import { db } from "../db";

export async function createPost(
  options: { content: string },
  headers: Headers
) {
  const session = await auth.api.getSession({ headers });
  if (!session) throw new Error("Unauthorized");

  const post = {
    content: options.content,
    userId: session.user.id,
    likes: [],
    comments: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await Posts.insertOne(post);

  // Fetch del usuario
  const user = await db
    .collection("user")
    .findOne(
      { _id: new ObjectId(session.user.id) },
      { projection: { password: 0, email: 0 } }
    );

  return {
    ...post,
    _id: result.insertedId,
    user,
  };
}

export async function getPosts() {
  const posts = await Posts.aggregate([
    { $sort: { createdAt: -1 } },

    {
      $addFields: {
        userObjectId: { $toObjectId: "$userId" },
      },
    },

    {
      $lookup: {
        from: "user",
        localField: "userObjectId",
        foreignField: "_id",
        as: "user",
      },
    },

    { $unwind: "$user" },

    {
      $project: {
        "user.password": 0,
        "user.email": 0,
      },
    },
  ]).toArray();

  return posts;
}

export async function getPostById(id: string) {
  const post = await Posts.aggregate([
    { $match: { _id: new ObjectId(id) } },

    {
      $addFields: {
        userObjectId: { $toObjectId: "$userId" },
      },
    },

    {
      $lookup: {
        from: "user",
        localField: "userObjectId",
        foreignField: "_id",
        as: "user",
      },
    },

    { $unwind: "$user" },

    {
      $project: {
        "user.password": 0,
        "user.email": 0,
      },
    },
  ]).toArray();

  if (!post[0]) throw new NotFoundError("Post not found");
  return post[0];
}

export async function deletePost(id: string, headers: Headers) {
  const session = await auth.api.getSession({ headers });
  if (!session) throw new Error("Unauthorized");

  const post = await Posts.findOne({ _id: new ObjectId(id) });

  if (!post) throw new NotFoundError("Post not found");

  if (post.userId !== session.user.id) {
    throw new Error("You are not allowed to delete this post");
  }

  await Posts.deleteOne({ _id: new ObjectId(id) });

  return { success: true, message: "Post deleted successfully" };
}

export async function toggleLike(id: string, headers: Headers) {
  try {
    const session = await auth.api.getSession({ headers });
    if (!session) throw new Error("Unauthorized");

    const userId = session.user.id;

    const post = await Posts.findOne({ _id: new ObjectId(id) });
    if (!post) throw new NotFoundError("Post not found");

    const alreadyLiked = post.likes.includes(userId);

    const addLike = await Posts.findOneAndUpdate(
      {
        _id: new ObjectId(id),
      },
      {
        [alreadyLiked ? "$pull" : "$push"]: { likes: userId },
      },
      {
        returnDocument: "after",
      }
    );

    const posts = await Posts.aggregate([
      { $match: { _id: new ObjectId(id) } },

      // convertir userId (string) -> ObjectId para el lookup
      {
        $addFields: {
          userObjectId: { $toObjectId: "$userId" },
        },
      },

      // traer usuario del autor del post
      {
        $lookup: {
          from: "user",
          localField: "userObjectId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },

      // opcional: proyectar campos (ocultar password/email)
      {
        $project: {
          "user.password": 0,
          "user.email": 0,
        },
      },
    ]).toArray();

    const postWithUser = posts[0];
    if (!postWithUser) throw new NotFoundError("Post not found after update");

    return postWithUser;
  } catch (error) {
    console.error(error);
  }
}

export async function addComment(
  id: string,
  content: string,
  headers: Headers
) {
  const session = await auth.api.getSession({ headers });
  if (!session) throw new Error("Unauthorized");

  const userId = session.user.id;

  const newComment = {
    _id: new ObjectId(),
    userId,
    content,
    createdAt: new Date(),
  };

  // 1) Push del nuevo comentario
  const result = await Posts.updateOne(
    { _id: new ObjectId(id) },
    {
      $push: { comments: newComment },
      $set: { updatedAt: new Date() },
    }
  );

  if (result.matchedCount === 0) {
    throw new NotFoundError("Post not found");
  }

  // 2) Devolvemos el post actualizado con el usuario embebido usando aggregate
  const posts = await Posts.aggregate([
    { $match: { _id: new ObjectId(id) } },

    // convertir userId (string) -> ObjectId para el lookup
    {
      $addFields: {
        userObjectId: { $toObjectId: "$userId" },
      },
    },

    // traer usuario del autor del post
    {
      $lookup: {
        from: "user",
        localField: "userObjectId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },

    // opcional: proyectar campos (ocultar password/email)
    {
      $project: {
        "user.password": 0,
        "user.email": 0,
      },
    },
  ]).toArray();

  const postWithUser = posts[0];
  if (!postWithUser) throw new NotFoundError("Post not found after update");

  return postWithUser;
}
export async function postOfTheDay() {
  const date24hAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const post = await Posts.aggregate([
    {
      $match: {
        createdAt: { $gte: date24hAgo },
      },
    },

    {
      $addFields: {
        userObjectId: { $toObjectId: "$userId" },
      },
    },

    {
      $addFields: {
        likesCount: { $size: "$likes" },
      },
    },
    {
      $sort: {
        likesCount: -1,
        createdAt: -1,
      },
    },
    { $limit: 1 },

    {
      $lookup: {
        from: "user",
        localField: "userObjectId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },

    {
      $project: {
        userId: 1,
        content: 1,
        likes: 1,
        likesCount: 1,
        createdAt: 1,
        updatedAt: 1,
        "user._id": 1,
        "user.username": 1,
        "user.name": 1,
      },
    },
  ]).toArray();

  return post[0] || null;
}
