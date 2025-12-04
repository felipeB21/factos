import { Collection, ObjectId } from "mongodb";
import { db } from "../db";

interface Comment {
  _id: ObjectId;
  userId: string;
  content: string;
  createdAt: Date;
}

interface Post {
  _id?: ObjectId;
  content: string;
  userId: string;
  likes: string[];
  comments: Comment[];
  createdAt: Date;
  updatedAt: Date;
}

export const Posts: Collection<Post> = db.collection<Post>("posts");
