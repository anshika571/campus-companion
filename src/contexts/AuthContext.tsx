import React, { createContext, useContext, useState, ReactNode } from "react";
import { User } from "@/data/mockData";
import api from '@/lib/api';
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: "student" | "admin") => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const userData = response.data;
      localStorage.setItem('token', userData.token);
      setUser(userData);
      return true;
    } catch (error) {
      console.error('Login error', error);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string, role: "student" | "admin"): Promise<boolean> => {
    try {
      // Mock department and year for now
      const department = "Computer Science";
      const year = role === "student" ? "1st Year" : "";
      const rollNo = role === "student" ? "CS2026001" : "";
      
      const response = await api.post('/auth/register', { name, email, password, role, department, year, rollNo });
      const userData = response.data;
      localStorage.setItem('token', userData.token);
      setUser(userData);
      return true;
    } catch (error) {
      console.error('Register error', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
