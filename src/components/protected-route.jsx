// import { Navigate } from "react-router-dom";

// export default function ProtectedRoute({ children }) {
//   const token = localStorage.getItem("accessToken");

//   return token ? children : <Navigate to="/" replace />;
// }

import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated =
    localStorage.getItem("devAuth") === "true";

  return isAuthenticated ? children : <Navigate to="/" replace />;
}