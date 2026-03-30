import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import useAuthStore from "../stores/useAuthStore";
import CommentList from "../components/CommentList";
import "../styles/post-card.css";

export default function PostCard({ post }) {
  const queryClient = useQueryClient();
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  // normalize ids to string
  const myId = user?.id?.toString?.();

  // derive liked status (ensure likes are array of ids)
  const likedByMe = useMemo(() => {
    if (!post?.likes) return false;
    return post.likes.some((l) => l?.toString?.() === myId);
  }, [post?.likes, myId]);

  // Like/unlike mutation
  const likeMutation = useMutation({
    mutationFn: () => api.post(`/posts/${post._id}/like`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["publicFeed"] });
      queryClient.invalidateQueries({ queryKey: ["profile", post.author?._id] });
      queryClient.invalidateQueries({ queryKey: ["post", post._id] });
    }
  });

  const handleLike = () => {
    if (!token) return navigate("/login");
    likeMutation.mutate();
  };

  // comment UI
  const [showComments, setShowComments] = useState(false);

  return (
    <article className="post-card card">
      <header className="post-head">
        <div className="post-author">
          <Link to={`/profile/${post.author?._id}`} className="author-link">
            <span className="avatar">{(post.author?.username || "U").charAt(0).toUpperCase()}</span>
            <div className="author-meta">
              <div className="author-name">{post.author?.username || "user"}</div>
              <div className="author-sub small-muted">{new Date(post.createdAt).toLocaleString()}</div>
            </div>
          </Link>
        </div>

        <div className="post-actions">
          {/* reserved for dropdown / share icons */}
        </div>
      </header>

      <div className="post-body">{post.content}</div>

      <footer className="post-footer">
        <div className="post-controls">
          <button className="btn-like" onClick={handleLike} disabled={likeMutation.isLoading}>
            {likeMutation.isLoading ? "..." : likedByMe ? `♥ ${post.likes?.length || 0}` : `♡ ${post.likes?.length || 0}`}
          </button>

          <button
            className="btn-comment"
            onClick={() => {
              if (!token) return navigate("/login");
              setShowComments((s) => !s);
            }}
          >
            💬 {post.comments?.length || 0}
          </button>
        </div>

        {!token && (
          <div className="login-prompt small-muted">
            <Link to="/login">Login</Link> to like, comment or follow
          </div>
        )}
      </footer>

      {showComments && (
        <div className="post-comments">
          <CommentList postId={post._id} />
        </div>
      )}
    </article>
  );
}
