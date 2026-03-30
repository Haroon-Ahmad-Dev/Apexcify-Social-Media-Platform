import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function CreatePost() {
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (newPost) => api.post("/posts", newPost),
    onSuccess: () => {
      // clear and refresh feed
      setContent("");
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      navigate("/feed");
    }
  });

  const submit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    createMutation.mutate({ content });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 className="main-head">Create Post</h2>

      <form onSubmit={submit}>
        <textarea
          rows="5"
          style={{ width: "100%" }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
        />
        <div>
          <button  className="postbtn" type="submit" disabled={createMutation.isLoading}>
            {createMutation.isLoading ? "Posting..." : "Post"}
          </button>
        </div>
        {createMutation.isError && (
          <div style={{ color: "red", marginTop: 8 }}>
            {createMutation.error?.response?.data?.message || "Create failed"}
          </div>
        )}
      </form>
    </div>
  );
}
