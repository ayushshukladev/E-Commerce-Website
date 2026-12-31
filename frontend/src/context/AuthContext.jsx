import React, { createContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("user.info");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch (error) {
            console.error("Error loading user:", error);
            return null;
        }
    });

    const [token, setToken] = useState(() => {
        return localStorage.getItem("auth.token") || null;
    });

    // Login function
    const login = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);

        localStorage.setItem(
            "user.info",
            JSON.stringify(userData)
        );

        if (authToken) {
            localStorage.setItem("auth.token", authToken);
        }
    };

    // Logout function
    const logout = () => {
        setUser(null);
        setToken(null);

        localStorage.removeItem("user.info");
        localStorage.removeItem("auth.token");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;