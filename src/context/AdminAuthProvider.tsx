'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ShieldCheck } from 'lucide-react';
import Logo from '@/components/common/logo';

const ADMIN_PASSWORD = '1234';
const SESSION_STORAGE_KEY = 'admin-authenticated';

interface AdminAuthContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // This effect should only run on the client side
    if (typeof window !== 'undefined') {
        const sessionAuth = sessionStorage.getItem(SESSION_STORAGE_KEY);
        if (sessionAuth === 'true') {
            setIsAuthenticated(true);
        }
    }
  }, []);

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
      setIsAuthenticated(true);
      toast({
        title: 'Login Successful',
        description: 'Welcome to the Admin Dashboard.',
      });
      return true;
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Incorrect password. Please try again.',
      });
      return false;
    }
  };

  const logout = () => {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    setIsAuthenticated(false);
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
  };

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}

function AdminLoginScreen() {
    const { login } = useAdminAuth();
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const success = login(password);
        if (!success) {
            setPassword('');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
        <Card className="w-full max-w-sm">
            <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                    <Logo className="text-4xl"/>
                </div>
            <CardTitle className="font-headline text-2xl flex items-center justify-center gap-2">
                <ShieldCheck className="w-6 h-6" />
                Admin Access Required
            </CardTitle>
            <CardDescription>
                Please enter the password to access the dashboard.
            </CardDescription>
            </CardHeader>
            <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
                <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
                <Button type="submit" className="w-full font-bold">
                Unlock Dashboard
                </Button>
            </form>
            <div className="mt-4 text-center">
                <Button asChild variant="link">
                    <Link href="/">Back to Home</Link>
                </Button>
            </div>
            </CardContent>
        </Card>
        </div>
    );
}

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAdminAuth();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return null; // Or a loading spinner
    }

    if (isAuthenticated) {
        return <>{children}</>;
    }

    return <AdminLoginScreen />;
}
