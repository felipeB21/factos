"use client";

import { factoOfTheDay } from "@/actions/posts";
import { useEffect, useState } from "react";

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

export default function FactoDay() {
  const [facto, setFacto] = useState<Post>();

  useEffect(() => {
    const post = async () => {
      const data = await factoOfTheDay();
      console.log(data);

      setFacto(data);
    };

    post();
  }, []);
  return <div>{facto?.content}</div>;
}
