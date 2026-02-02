'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { EmployeeTable } from '@/components/employee-table';
import { EmployeeForm } from '@/components/employee-form';

interface Employee {
  _id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  department: string;
  position?: string;
  salary?: number;
  dateOfJoining?: string;
}

export default function EmployeesPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleAdd = () => {
    setSelectedEmployee(null);
    setFormOpen(true);
  };

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setSelectedEmployee(null);
  };

  const handleFormSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="flex bg-slate-950 min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">Employees</h1>
            <p className="text-slate-400">Manage your employee database</p>
          </div>

          {/* Employee Table */}
          <EmployeeTable
            key={refreshTrigger}
            onAdd={handleAdd}
            onEdit={handleEdit}
          />
        </div>
      </main>

      {/* Employee Form Dialog */}
      <EmployeeForm
        open={formOpen}
        employee={selectedEmployee}
        onClose={handleFormClose}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
}
