import React, { useState } from "react";
import Login from "./Login";
import PostForm from "./PostForm";
import PostList from "./PostList";

export default function App() {
  const [token, setToken] = useState("");
  const [posts, setPosts] = useState([]);

  return (
    <div>
      <h1>Simple Blog</h1>
      {!token ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <PostForm token={token} setPosts={setPosts} />
          <PostList token={token} posts={posts} setPosts={setPosts} />
        </>
      )}
    </div>
  );
}
