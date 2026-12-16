import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/protected-route";
import Sign from "../pages/Authetication/sign-in";
import Verify from "../pages/Authetication/verify";
import AppLayout from "../layouts/app-layout";
import Overview from "../pages/overview/overview";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Sign />} />
        <Route path="/verify" element={<Verify />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
         <Route path="/overview" element={<Overview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
