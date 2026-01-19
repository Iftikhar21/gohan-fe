import { createContext, useContext, useEffect, useState } from "react";
import type { AuthContextType } from "../types/auth";
import type { User } from "../types/user";
import api from "../api/api";

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        let parsedUser: User | null = null;
        if (storedUser) {
            try {
                parsedUser = JSON.parse(storedUser);
            } catch {
                parsedUser = null;
            }
        }
        if (
            storedToken &&
            parsedUser &&
            parsedUser.role
        ) {
            setToken(storedToken);
            setUser(parsedUser);
            api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
        } else {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setToken(null);
            setUser(null);
            delete api.defaults.headers.common["Authorization"];
        }

        setLoading(false);
    }, []);

    const register = async (username: string, email: string, password: string) => {
        const res = await api.post("/auth/register", {
            username,
            email,
            passwordHash: password,
            roleId: 2
        });
        return res.data;
    }

    const login = async (email: string, password: string) => {
        const res = await api.post("/auth/login", { email, password });
        console.log(res.data.data);

        const token = res.data.data.token;

        localStorage.setItem("token", token);

        api.defaults.headers.common[
            "Authorization"
        ] = `Bearer ${token}`;

        setToken(token);

        const me = await api.get("/auth/me");
        setUser(me.data.data);
        localStorage.setItem("user", JSON.stringify(me.data.data));
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        delete api.defaults.headers.common["Authorization"];

        setToken(null);
        setUser(null);
    };

    if (loading) return null; // atau loader

    return (
        <AuthContext.Provider value={{ user, token, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);