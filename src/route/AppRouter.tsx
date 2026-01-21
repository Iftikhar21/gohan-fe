import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/auth/Login";
import ProtectedRoute from "./ProtectedRoute";
import DashboardPage from "../pages/dashboard/DashboardPage";
import RegisterPage from "../pages/auth/Register";
import RolePage from "../pages/role/RolePage";
import DivisionPage from "../pages/divisions/DivisionPage";

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />
            <Route path="/admin">
                <Route
                    path="roles"
                    element={
                        <ProtectedRoute>
                            <RolePage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="divisions"
                    element={
                        <ProtectedRoute>
                            <DivisionPage />
                        </ProtectedRoute>
                    }
                />
            </Route>
        </Routes>
    );
}