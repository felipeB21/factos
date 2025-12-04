"use client";

import { useState, useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatRelativeTime } from "@/utils/date";
import PostForm from "@/components/post";
import { HugeiconsIcon } from "@hugeicons/react";
import { Comment02Icon, FavouriteIcon } from "@hugeicons/core-free-icons";

interface Post {
  id: string;
  content: string;
  user: User;
  createdAt: string;
  likes: string[];
  comments: string[];
}

interface User {
  id: string;
  name: string;
  username: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) throw new Error("Error al obtener posts");

        const data = await res.json();
        console.log(data);

        setPosts(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los posts");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <Spinner />
      </div>
    );
  if (error) return <p>{error}</p>;

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  return (
    <main className="font-sans flex justify-between p-8">
      <div className="sticky">
        <h1>FACTO</h1>
      </div>
      <div>
        {posts.length === 0 && <p>No hay posts aún</p>}
        <ul>
          <PostForm addPost={(post) => setPosts([post, ...posts])} />
          {posts.map((post, index) => (
            <li key={index} className="p-4 border-t border-l border-r">
              <div className="flex items-start gap-2">
                <Avatar>
                  <Avatar>
                    <AvatarFallback>
                      {getInitials(post.user.name)}
                    </AvatarFallback>
                  </Avatar>
                </Avatar>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h5 className="font-semibold">{post.user.name}</h5>
                    <p className="text-xs text-stone-300 font-mono">
                      @{post.user.username}
                    </p>
                    <p className="text-xs text-stone-400">
                      {formatRelativeTime(post.createdAt)}
                    </p>
                  </div>
                  <p className="text-sm">{post.content}</p>
                  <div className="text-xs mt-2 flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <HugeiconsIcon icon={FavouriteIcon} className="w-4 h-4" />
                      <p>{post.likes.length}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <HugeiconsIcon icon={Comment02Icon} className="w-4 h-4" />
                      <p>{post.comments.length}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
