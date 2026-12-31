
import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedAdminRoute = () => {
    const { user, token } = useContext(AuthContext);

    if (!user || !token) {
        return <Navigate to="/Login" replace />;
    }

    if (user.role?.toLowerCase() !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedAdminRoute;
