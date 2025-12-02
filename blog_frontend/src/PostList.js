import React, { useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function PostList({ token, posts, setPosts }) {
  useEffect(() => {
    const fetchPosts = async () => {
      const res = await axios.get(`${API}/api/posts/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(res.data);
    };

    fetchPosts();
  }, [token, setPosts]);

  return (
    <div>
      <h2>Posts</h2>
      {posts.map((p) => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
          <small>By {p.author_name}</small>
        </div>
      ))}
    </div>
  );
}
