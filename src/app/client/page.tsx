"use client";

import { useEffect, useState } from "react";

export default function PostClient() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.posts));
  }, []);

  return (
    <div>
      <h1 className="text-center mt-5 mb-2 font-bold text-3xl">
        Página CLIENT
      </h1>
      <button
        className="bg-slate-400 p-2 rounded-md text-white mb-5 ml-2 font-bold"
        onClick={() => alert("AQUI É A PÁGINA POSTS COM 'USE CLIENT'")}
      >
        Botão de info
      </button>
      <div className="flex flex-col gap-4 mx-2">
        {posts.map((post: any) => (
          <div key={post.id} className="bg-gray-200 p-4 rounded-md">
            <h2 className="font-bold">{post.title}</h2>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
