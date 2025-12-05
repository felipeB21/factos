"use client";
import React, { use, useEffect, useState } from "react";
import { getPostById } from "@/actions/posts";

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

export default function FactoIdPage(props: {
  params: Promise<{ _id: string }>;
}) {
  const { _id } = use(props.params);
  const [facto, setFacto] = useState<Post>();

  useEffect(() => {
    const post = async () => {
      const data = await getPostById({ _id });
      console.log(data);

      setFacto(data);
    };

    post();
  }, [_id]);

  return <div>{facto?.content}</div>;
}
