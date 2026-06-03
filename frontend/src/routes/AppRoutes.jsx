import { Route, Routes } from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ChangePassword from "../pages/ChangePassword";
import AdminDashboard from "../pages/admin/AdminDashboard";
import StoreList from "../pages/user/StoreList";
import OwnerDashboard from "../pages/owner/OwnerDashboard";
import MyRatings from "../pages/user/MyRatings";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route
                path="/change-password"
                element={
                    <ProtectedRoute>
                        <ChangePassword />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute role="ADMIN">
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/stores"
                element={
                    <ProtectedRoute role="USER">
                        <StoreList />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/my-ratings"
                element={
                    <ProtectedRoute role="USER">
                        <MyRatings />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/owner"
                element={
                    <ProtectedRoute role="STORE_OWNER">
                        <OwnerDashboard />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
};

export default AppRoutes;