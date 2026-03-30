// import React from "react";
// import { useParams } from "react-router-dom";
// import { useQuery } from "@tanstack/react-query";
// import api from "../api/axios";

// const fetchProfile = async (id) => {
//   const res = await api.get(`/users/${id}`);
//   return res.data;
// };



// export default function Profile() {
//   const { id } = useParams();
//   const { data, isLoading, isError, error } = useQuery({
//     queryKey: ["profile", id],
//     queryFn: () => fetchProfile(id),
//     enabled: !!id
//   });

//   if (isLoading) return <div style={{ padding: 20 }}>Loading...</div>;
//   if (isError) return <div style={{ padding: 20 }}>Error: {error?.message}</div>;

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>{data.username}</h2>
//       <p>{data.bio}</p>
//       <p>Followers: {data.followers?.length}</p>
//       <p>Following: {data.following?.length}</p>
//     </div>
//   );
// }



import React from "react";
import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import useAuthStore from "../stores/useAuthStore";

const fetchProfile = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

const fetchUserPosts = async (id) => {
  const res = await api.get("/posts/public"); // fallback
  return res.data.filter((p) => p.author?._id === id || p.author?.id === id);
};

export default function Profile() {
  const { id } = useParams();
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["profile", id],
    queryFn: () => fetchProfile(id),
    enabled: !!id
  });

  const { data: posts = [] } = useQuery({
    queryKey: ["profilePosts", id],
    queryFn: () => fetchUserPosts(id),
    enabled: !!id
  });

  const followMutation = useMutation({
    mutationFn: () => api.post(`/users/${id}/follow`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", id] });
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["publicFeed"] });
    }
  });

  const unfollowMutation = useMutation({
    mutationFn: () => api.post(`/users/${id}/unfollow`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", id] });
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["publicFeed"] });
    }
  });

  if (isLoading) return <div style={{ padding: 20 }}>Loading profile...</div>;
  if (!data) return <div style={{ padding: 20 }}>No profile</div>;

  const amFollowing = data.followers?.some((f) => f._id?.toString() === user?.id?.toString());

  return (
    <div style={{ padding: 20 }}>
      <h2>{data.username}</h2>
      <p>{data.bio}</p>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <div>Followers: {data.followers?.length || 0}</div>
        <div>Following: {data.following?.length || 0}</div>

        {/* Follow/unfollow - only for logged in users and not self */}
        {token && user?.id !== id && (
          <>
            {!amFollowing ? (
              <button onClick={() => followMutation.mutate()} disabled={followMutation.isLoading}>
                {followMutation.isLoading ? "..." : "Follow"}
              </button>
            ) : (
              <button onClick={() => unfollowMutation.mutate()} disabled={unfollowMutation.isLoading}>
                {unfollowMutation.isLoading ? "..." : "Unfollow"}
              </button>
            )}
          </>
        )}

        {!token && <div style={{ color: "#666" }}>Login to follow</div>}
      </div>

      <hr style={{ margin: "16px 0" }} />

      <h3>Posts by {data.username}</h3>
      {posts.length === 0 && <div>No posts yet.</div>}
      {posts.map((p) => (
        <div key={p._id} style={{ marginBottom: 12 }} className="post-card">
          <div style={{ fontWeight: 600 }}>{p.author?.username}</div>
          <div>{p.content}</div>
        </div>
      ))}
    </div>
  );
}
