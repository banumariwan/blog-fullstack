import React from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function Login({ setToken }) {
  const login = async () => {
    const res = await axios.post(`${API}/api/token/`, {
      username: "admin",
      password: "admin",
    });
    setToken(res.data.access);
  };

  return <button onClick={login}>Login</button>;
}
