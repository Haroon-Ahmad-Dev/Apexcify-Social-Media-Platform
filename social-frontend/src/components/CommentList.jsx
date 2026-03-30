// import React, { useState } from "react";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import api from "../api/axios";
// import useAuthStore from "../stores/useAuthStore";
// import { useNavigate } from "react-router-dom";

// // fetch comments for a post
// const fetchComments = async (postId) => {
//   // we rely on post.populate('comments') from backend when fetching feed, but
//   // to ensure latest after adding comment we also fetch single post endpoint if exists.
//   const res = await api.get(`/posts/${postId}`);
//   // if backend returns single post with comments:
//   if (res.data?.comments) return res.data.comments;
//   // fallback: call public feed and find post
//   const all = await api.get("/posts/public");
//   const post = all.data.find((p) => p._id === postId);
//   return post?.comments || [];
// };

// export default function CommentList({ postId }) {
//   const queryClient = useQueryClient();
//   const token = useAuthStore((s) => s.token);
//   const navigate = useNavigate();
//   const [text, setText] = useState("");

//   const { data: comments = [], isLoading } = useQuery({
//     queryKey: ["postComments", postId],
//     queryFn: () => fetchComments(postId),
//     // if you have /posts/:id route, use that instead
//   });

//   const createComment = useMutation({
//     mutationFn: (payload) => api.post(`/posts/${postId}/comment`, payload),
//     onSuccess: () => {
//       setText("");
//       // refresh related caches
//       queryClient.invalidateQueries({ queryKey: ["feed"] });
//       queryClient.invalidateQueries({ queryKey: ["publicFeed"] });
//       queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
//       queryClient.invalidateQueries({ queryKey: ["post", postId] });
//     }
//   });

//   const submit = (e) => {
//     e.preventDefault();
//     if (!token) return navigate("/login");
//     if (!text.trim()) return;
//     createComment.mutate({ text });
//   };

//   return (
//     <div>
//       <div style={{ marginBottom: 8 }}>
//         {isLoading ? (
//           <div>Loading comments...</div>
//         ) : (
//           comments.map((c) => (
//             <div key={c._id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
//               <strong>{c.author?.username}</strong> <span style={{ color: "#666", fontSize: 12 }}>{new Date(c.createdAt).toLocaleString()}</span>
//               <div>{c.text}</div>
//             </div>
//           ))
//         )}
//       </div>

//       <form onSubmit={submit}>
//         <textarea
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           rows={3}
//           style={{ width: "100%", marginBottom: 8 }}
//           placeholder="Write a comment..."
//         />
//         <div style={{ display: "flex", gap: 8 }}>
//           <button type="submit" disabled={createComment.isLoading}>{createComment.isLoading ? "Posting..." : "Post Comment"}</button>
//           {!token && <button type="button" onClick={() => navigate("/login")}>Login to comment</button>}
//         </div>
//         {createComment.isError && <div style={{ color: "red", marginTop: 8 }}>{createComment.error?.response?.data?.message || 'Unable to post comment'}</div>}
//       </form>
//     </div>
//   );
// }



import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import useAuthStore from "../stores/useAuthStore";
import { useNavigate } from "react-router-dom";
import "../styles/comment-list.css";

// fetch comments for a post
const fetchComments = async (postId) => {
  // Prefer single post endpoint if exists
  const res = await api.get(`/posts/${postId}`);
  if (res.data?.comments) return res.data.comments;
  const all = await api.get("/posts/public");
  const post = all.data.find((p) => p._id === postId);
  return post?.comments || [];
};

export default function CommentList({ postId }) {
  const queryClient = useQueryClient();
  const token = useAuthStore((s) => s.token);
  const navigate = useNavigate();
  const [text, setText] = useState("");

  const { data: comments = [], isLoading } = useQuery({
    queryKey: ["postComments", postId],
    queryFn: () => fetchComments(postId)
  });

  const createComment = useMutation({
    mutationFn: (payload) => api.post(`/posts/${postId}/comment`, payload),
    onSuccess: () => {
      setText("");
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["publicFeed"] });
      queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
    }
  });

  const submit = (e) => {
    e.preventDefault();
    if (!token) return navigate("/login");
    if (!text.trim()) return;
    createComment.mutate({ text });
  };

  return (
    <div className="comments-wrap">
      <div className="comments-list">
        {isLoading ? (
          <div className="small-muted">Loading comments...</div>
        ) : (
          comments.map((c) => (
            <div className="comment-item" key={c._id}>
              <div className="comment-head">
                <span className="comment-author">{c.author?.username}</span>
                <span className="comment-time small-muted">{new Date(c.createdAt).toLocaleString()}</span>
              </div>
              <div className="comment-text">{c.text}</div>
            </div>
          ))
        )}
      </div>

      <form className="comment-form" onSubmit={submit}>
        <textarea
          className="comment-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="Write a comment..."
        />
        <div className="comment-actions">
          <button className="btn-primary" type="submit" disabled={createComment.isLoading}>
            {createComment.isLoading ? "Posting..." : "Post Comment"}
          </button>
          {!token && (
            <button type="button" className="btn-link" onClick={() => navigate("/login")}>
              Login to comment
            </button>
          )}
        </div>

        {createComment.isError && <div className="error-msg">{createComment.error?.response?.data?.message || "Unable to post comment"}</div>}
      </form>
    </div>
  );
}
