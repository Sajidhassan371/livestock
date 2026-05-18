"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "viewer" | "worker";
  avatar?: string;
  farmId?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for showcase
const DEMO_USERS: Record<string, User & { password: string }> = {
  "admin@farmvista.com": {
    id: "1",
    email: "admin@farmvista.com",
    name: "John Anderson",
    role: "admin",
    password: "admin123",
    avatar: "/avatars/admin.jpg",
    farmId: "farm-001",
  },
  "viewer@farmvista.com": {
    id: "2",
    email: "viewer@farmvista.com",
    name: "Sarah Miller",
    role: "viewer",
    password: "viewer123",
    avatar: "/avatars/viewer.jpg",
    farmId: "farm-001",
  },
  "worker@farmvista.com": {
    id: "3",
    email: "worker@farmvista.com",
    name: "Mike Johnson",
    role: "worker",
    password: "worker123",
    avatar: "/avatars/worker.jpg",
    farmId: "farm-001",
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("farmvista_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("farmvista_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const demoUser = DEMO_USERS[email.toLowerCase()];
    
    if (demoUser && demoUser.password === password) {
      const { password: _, ...userData } = demoUser;
      setUser(userData);
      localStorage.setItem("farmvista_user", JSON.stringify(userData));
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
    throw new Error("Invalid email or password");
  };

  const register = async (email: string, password: string, name: string, role: string) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if user already exists
    if (DEMO_USERS[email.toLowerCase()]) {
      setIsLoading(false);
      throw new Error("User already exists");
    }

    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: email.toLowerCase(),
      name,
      role: role as "admin" | "viewer" | "worker",
      farmId: "farm-001",
    };

    setUser(newUser);
    localStorage.setItem("farmvista_user", JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("farmvista_user");
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("farmvista_user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
