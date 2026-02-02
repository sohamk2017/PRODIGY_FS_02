'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building2, Briefcase } from 'lucide-react';

interface Stats {
  totalEmployees: number;
  departments: Record<string, number>;
  avgSalary: number;
}

export function DashboardStats() {
  const [stats, setStats] = useState<Stats>({
    totalEmployees: 0,
    departments: {},
    avgSalary: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/employees');
        if (response.ok) {
          const employees = await response.json();

          // Calculate stats
          const totalEmployees = employees.length;
          const departments: Record<string, number> = {};
          let totalSalary = 0;

          employees.forEach((emp: any) => {
            departments[emp.department] = (departments[emp.department] || 0) + 1;
            totalSalary += emp.salary || 0;
          });

          const avgSalary = totalEmployees > 0 ? Math.round(totalSalary / totalEmployees) : 0;

          setStats({
            totalEmployees,
            departments,
            avgSalary,
          });
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border-slate-700 bg-slate-900">
            <CardHeader className="pb-2">
              <div className="h-4 w-24 animate-pulse bg-slate-700 rounded" />
            </CardHeader>
            <CardContent>
              <div className="h-8 w-12 animate-pulse bg-slate-700 rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* Total Employees */}
      <Card className="border-slate-700 bg-slate-900">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-300">Total Employees</CardTitle>
          <Users className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">{stats.totalEmployees}</div>
          <p className="text-xs text-slate-400 mt-1">Active employees</p>
        </CardContent>
      </Card>

      {/* Active Departments */}
      <Card className="border-slate-700 bg-slate-900">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-300">Departments</CardTitle>
          <Building2 className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">{Object.keys(stats.departments).length}</div>
          <p className="text-xs text-slate-400 mt-1">Active departments</p>
        </CardContent>
      </Card>

      {/* Average Salary */}
      <Card className="border-slate-700 bg-slate-900">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-300">Avg Salary</CardTitle>
          <Briefcase className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">
            ${(stats.avgSalary / 1000).toFixed(1)}K
          </div>
          <p className="text-xs text-slate-400 mt-1">Average per employee</p>
        </CardContent>
      </Card>
    </div>
  );
}
