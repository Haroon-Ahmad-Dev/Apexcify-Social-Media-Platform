// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import useAuthStore from "../stores/useAuthStore";
// import "../styles/navbar.css";

// export default function Navbar() {
//   const { token, user, logout } = useAuthStore();
//   const navigate = useNavigate();

//   return (
//     <nav className="nav">
//       <div className="nav-left">
//         <Link to="/" className="brand">SocialApp</Link>
//         {token && <Link to="/feed">Feed</Link>}
//         {token && <Link to="/post/create">Create Post</Link>}
//       </div>

//       <div className="nav-right">
//         {!token ? (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/signup">Sign Up</Link>
//           </>
//         ) : (
//           <>
//             <Link to={`/profile/${user?.id}`}>Profile</Link>
//             <button onClick={() => { logout(); navigate("/"); }}>Logout</button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }



import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/useAuthStore";
import ThemeToggle from "./ThemeToggle";
import "../styles/navbar.css";

export default function Navbar() {
  const { token, user, logout } = useAuthStore();
  const navigate = useNavigate();

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand" aria-label="Home">
          <span className="brand-logo">⟠</span>
          <span className="brand-text">Apexcify</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          {token && <Link to="/feed">Feed</Link>}
          {token && <Link to="/post/create">Create</Link>}
        </div>
      </div>

      <div className="nav-right">
        <ThemeToggle />

        {!token ? (
          <>
            <Link to="/login" className="btn-link">Login</Link>
            <Link to="/signup" className="btn-primary">Sign Up</Link>
          </>
        ) : (
          <>
            <Link to={`/profile/${user?.id}`} className="profile-link">{user?.username}</Link>
            <button className="btn-ghost" onClick={() => { logout(); navigate("/"); }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
