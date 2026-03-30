// import React from "react";
// import { useQuery } from "@tanstack/react-query";
// import api from "../api/axios";
// import "../styles/feed.css";
// import PostCard from "./PostCard";

// const fetchFeed = async () => {
//   const res = await api.get("/posts");
//   return res.data;
// };

// export default function Feed() {
//   const { data, isLoading, isError, error } = useQuery({
//     queryKey: ["feed"],
//     queryFn: fetchFeed,
//     // keepPreviousData: true // optional
//   });

//   if (isLoading) return <div style={{ padding: 20 }}>Loading feed...</div>;
//   if (isError) return <div style={{ padding: 20 }}>Error loading feed: {error?.message}</div>;

//   return (
//     <div className="feed-container">
//       <h2>Feed</h2>

//       {data?.length === 0 && <p>No posts yet. Create one!</p>}
//       {data?.map((post) => (
//         <PostCard key={post._id} post={post} />
//       ))}
//     </div>
//   );
// }



import React from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";
import "../styles/feed.css";
import PostCard from "../pages/PostCard";

const fetchFeed = async () => {
  const res = await api.get("/posts");
  return res.data;
};

export default function Feed() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["feed"],
    queryFn: fetchFeed
  });

  if (isLoading) return <div style={{ padding: 20 }}>Loading feed...</div>;
  if (isError) return <div style={{ padding: 20 }}>Error loading feed: {error?.message}</div>;

  return (
    <div className="feed-container">
      <h2 className="feed-title">Feed</h2>

      <div className="feed-list">
        {data?.length === 0 && <div className="empty card">No posts yet. Create one!</div>}
        {data?.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
}
