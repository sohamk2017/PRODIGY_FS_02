'use client';

import React from "react"

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

interface Employee {
  _id?: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  department: string;
  position?: string;
  salary?: number;
  dateOfJoining?: string;
}

interface EmployeeFormProps {
  open: boolean;
  employee: Employee | null;
  onClose: () => void;
  onSuccess: () => void;
}

const departments = ['HR', 'Engineering', 'Sales', 'Marketing', 'Finance', 'Operations'];

export function EmployeeForm({ open, employee, onClose, onSuccess }: EmployeeFormProps) {
  const [formData, setFormData] = useState<Employee>({
    fullName: '',
    email: '',
    phoneNumber: '',
    department: 'Engineering',
    position: 'Staff',
    salary: 0,
    dateOfJoining: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  // Set form data when employee changes
  useEffect(() => {
    if (employee) {
      setFormData({
        ...employee,
        dateOfJoining: employee.dateOfJoining
          ? new Date(employee.dateOfJoining).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
      });
    } else {
      setFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        department: 'Engineering',
        position: 'Staff',
        salary: 0,
        dateOfJoining: new Date().toISOString().split('T')[0],
      });
    }
    setErrors({});
  }, [employee, open]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }

    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const method = employee ? 'PUT' : 'POST';
      const url = employee ? `/api/employees/${employee._id}` : '/api/employees';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          salary: parseFloat(formData.salary?.toString() || '0'),
        }),
      });

      if (response.ok) {
        toast.success(employee ? 'Employee updated successfully' : 'Employee created successfully');
        onClose();
        onSuccess();
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to save employee');
      }
    } catch (error) {
      console.error('Form error:', error);
      toast.error('Error saving employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="border-slate-600 bg-slate-800 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white">
            {employee ? 'Edit Employee' : 'Add New Employee'}
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            {employee ? 'Update employee information' : 'Enter employee details to add a new employee'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="space-y-1">
            <Label htmlFor="fullName" className="text-slate-200">
              Full Name *
            </Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: '' });
              }}
              className={`border-slate-600 bg-slate-700 text-white ${
                errors.fullName ? 'border-red-500' : ''
              }`}
              placeholder="John Doe"
            />
            {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <Label htmlFor="email" className="text-slate-200">
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              className={`border-slate-600 bg-slate-700 text-white ${
                errors.email ? 'border-red-500' : ''
              }`}
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
          </div>

          {/* Phone Number */}
          <div className="space-y-1">
            <Label htmlFor="phone" className="text-slate-200">
              Phone Number *
            </Label>
            <Input
              id="phone"
              value={formData.phoneNumber}
              onChange={(e) => {
                setFormData({ ...formData, phoneNumber: e.target.value });
                if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: '' });
              }}
              className={`border-slate-600 bg-slate-700 text-white ${
                errors.phoneNumber ? 'border-red-500' : ''
              }`}
              placeholder="+1234567890"
            />
            {errors.phoneNumber && <p className="text-xs text-red-500">{errors.phoneNumber}</p>}
          </div>

          {/* Department */}
          <div className="space-y-1">
            <Label htmlFor="department" className="text-slate-200">
              Department *
            </Label>
            <Select
              value={formData.department}
              onValueChange={(value) => setFormData({ ...formData, department: value })}
            >
              <SelectTrigger className="border-slate-600 bg-slate-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-slate-600 bg-slate-700">
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept} className="text-white">
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.department && <p className="text-xs text-red-500">{errors.department}</p>}
          </div>

          {/* Position */}
          <div className="space-y-1">
            <Label htmlFor="position" className="text-slate-200">
              Position
            </Label>
            <Input
              id="position"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="border-slate-600 bg-slate-700 text-white"
              placeholder="Senior Developer"
            />
          </div>

          {/* Salary */}
          <div className="space-y-1">
            <Label htmlFor="salary" className="text-slate-200">
              Salary
            </Label>
            <Input
              id="salary"
              type="number"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: parseFloat(e.target.value) })}
              className="border-slate-600 bg-slate-700 text-white"
              placeholder="0"
            />
          </div>

          {/* Date of Joining */}
          <div className="space-y-1">
            <Label htmlFor="dateOfJoining" className="text-slate-200">
              Date of Joining
            </Label>
            <Input
              id="dateOfJoining"
              type="date"
              value={formData.dateOfJoining}
              onChange={(e) => setFormData({ ...formData, dateOfJoining: e.target.value })}
              className="border-slate-600 bg-slate-700 text-white"
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-slate-600 text-slate-300 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
