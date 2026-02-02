'use client';

import { useAuth } from '@/context/auth-context';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Users,
  LogOut,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

export function Sidebar() {
  const { logout, adminEmail, loading } = useAuth();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
  };

  if (loading) {
    return (
      <div className="flex h-screen w-64 items-center justify-center border-r border-slate-700 bg-slate-900">
        <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="flex flex-col border-r border-slate-700 bg-slate-900 p-6 text-white w-64 min-h-screen">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-blue-500">EmpMgmt</h1>
        <p className="text-xs text-slate-400">Employee Management System</p>
      </div>

      {/* Admin Info */}
      <div className="mb-8 rounded-lg bg-slate-800 p-4">
        <p className="text-xs font-semibold text-slate-300 uppercase">Admin</p>
        <p className="truncate text-sm font-medium text-white">{adminEmail}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
            pathname === '/dashboard'
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </Link>

        <Link
          href="/employees"
          className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
            pathname === '/employees'
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Users className="h-5 w-5" />
          Employees
        </Link>
      </nav>

      {/* Logout Button */}
      <Button
        onClick={handleLogout}
        className="w-full bg-red-600 text-white hover:bg-red-700"
      >
        <LogOut className="mr-2 h-4 w-4" />
        Logout
      </Button>
    </div>
  );
}
