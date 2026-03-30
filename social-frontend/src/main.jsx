// import React from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import { QueryClientProvider } from "@tanstack/react-query";
// import queryClient from "./api/client";
// import App from "./App";
// import "./styles/globals.css";

// createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <QueryClientProvider client={queryClient}>
//       <BrowserRouter>
//         <App />
//       </BrowserRouter>
//     </QueryClientProvider>
//   </React.StrictMode>
// );


import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./api/client";
import App from "./App";
import "./styles/globals.css";

// theme store
import useThemeStore from "./stores/useThemeStore";

// set initial theme on load
const initialTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", initialTheme);

// subscribe to theme changes so attribute updates immediately
useThemeStore.subscribe((state) => {
  const t = state.theme;
  if (t) document.documentElement.setAttribute("data-theme", t);
});

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
