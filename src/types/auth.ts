import type { User } from "./user";

export interface AuthResponse {
    message: string;
    token: string;
    user: User;
}

export interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string) => Promise<{
        message: string;
        success: boolean;
        data: any;
    }>;
    logout: () => void;
}

export interface RegisterForm {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}