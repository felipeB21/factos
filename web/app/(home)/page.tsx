"use client";

import { useState, useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatRelativeTime } from "@/utils/date";
import PostForm from "@/components/post";
import { HugeiconsIcon } from "@hugeicons/react";
import { Comment02Icon, FavouriteIcon } from "@hugeicons/core-free-icons";
import { getUser } from "@/actions/auth";
import Link from "next/link";
import FactoDay from "@/components/facto-day";

interface Post {
  _id: string;
  content: string;
  user: User;
  createdAt: string;
  likes: string[];
  comments: string[];
}

interface User {
  _id: string;
  name: string;
  username: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      try {
        const user = await getUser();

        if (user) setCurrentUserId(user.id);

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
          method: "GET",
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Error al obtener posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los posts");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  const likePost = async (id: string) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/posts/${id}/like`,
        {
          method: "POST",
          credentials: "include",
        }
      );
      if (!res.ok) throw new Error("Error al dar like");
      const updatedPost = await res.json();

      setPosts((prev) =>
        prev.map((post) => (post._id === id ? updatedPost : post))
      );
    } catch (err) {
      console.error(err);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <Spinner />
      </div>
    );
  if (error) return <p>{error}</p>;

  return (
    <main className="font-sans flex justify-between">
      <div className="sticky">
        <h1>FACTO OF THE DAY</h1>
        <FactoDay />
      </div>
      <div>
        {posts.length === 0 && <p>No hay posts aún</p>}
        <ul>
          <PostForm addPost={(post) => setPosts([post, ...posts])} />
          {posts.map((post, index) => {
            const likedByMe = currentUserId
              ? post.likes.includes(currentUserId)
              : false;
            console.log(likedByMe);

            return (
              <li key={index} className="p-4 border-t border-l border-r">
                <div className="flex items-start gap-2">
                  <Avatar>
                    <AvatarFallback>
                      {post.user ? getInitials(post.user.name) : "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <Link href={`/facto/${post._id}`}>
                      <div className="flex items-center gap-2">
                        <h5 className="font-semibold">{post.user?.name}</h5>
                        <p className="text-xs text-stone-300 font-mono">
                          @{post.user?.username}
                        </p>
                        <p className="text-xs text-stone-400">
                          {formatRelativeTime(post.createdAt)}
                        </p>
                      </div>
                      <p className="text-sm">{post.content}</p>
                    </Link>

                    <div className="text-xs mt-2 flex items-center gap-3">
                      <button
                        className="flex items-center gap-1 cursor-pointer"
                        onClick={() => likePost(post._id)}
                      >
                        <HugeiconsIcon
                          icon={FavouriteIcon}
                          className={`w-4 h-4 ${
                            likedByMe ? "fill-red-500" : ""
                          }`}
                        />

                        <p>{post.likes.length}</p>
                      </button>
                      <button className="flex items-center gap-1 cursor-pointer">
                        <HugeiconsIcon
                          icon={Comment02Icon}
                          className="w-4 h-4"
                        />
                        <p>{post.comments.length}</p>
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
