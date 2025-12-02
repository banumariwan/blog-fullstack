import React, { useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function PostForm({ token, setPosts }) {
  const [form, setForm] = useState({ title: "", body: "" });

  const createPost = async () => {
    await axios.post(
      `${API}/api/posts/`,
      { title: form.title, body: form.body },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setForm({ title: "", body: "" });

    // Fetch updated posts
    const res = await axios.get(`${API}/api/posts/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setPosts(res.data);
  };

  return (
    <div>
      <h2>Create Post</h2>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        placeholder="Body"
        value={form.body}
        onChange={(e) => setForm({ ...form, body: e.target.value })}
      />
      <button onClick={createPost}>Publish</button>
    </div>
  );
}
