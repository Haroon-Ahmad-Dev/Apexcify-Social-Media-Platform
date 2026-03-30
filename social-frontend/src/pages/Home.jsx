// export default function Home() {
//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Welcome to Social App</h1>
//       <p>Login or sign up to continue.</p>
//     </div>
//   );
// }


import React from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";
import PostCard from "../pages/PostCard";
import "../styles/home.css";

const fetchPublicFeed = async () => {
  const res = await api.get("/posts/public");
  return res.data;
};

export default function Home() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["publicFeed"],
    queryFn: fetchPublicFeed,
    staleTime: 1000 * 60 // cache for 1 minute
  });

  return (
    <div className="home-wrap">
      <header className="hero">
        <h1>Welcome to SocialApp</h1>
        <p className="hero-sub">See what people are posting right now.</p>
      </header>

      <main className="home-main">
        <section className="posts">
          <h2>Recent Posts</h2>

          {isLoading && <div className="empty">Loading posts...</div>}
          {isError && <div className="empty error">Error: {error?.message}</div>}
          {!isLoading && data?.length === 0 && <div className="empty">No posts yet — be the first!</div>}

          {data?.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </section>

        {/* <aside className="sidebar">
          <div className="card">
            <h3>About</h3>
            <p>Public feed — anyone can view posts. Login to like, comment, or follow.</p>
          </div>
        </aside> */}
      </main>
    </div>
  );
}
