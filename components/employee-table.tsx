'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Edit2, Trash2, MoreHorizontal, Search, Plus } from 'lucide-react';
import { toast } from 'sonner';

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

interface EmployeeTableProps {
  onAdd: () => void;
  onEdit: (employee: Employee) => void;
}

export function EmployeeTable({ onAdd, onEdit }: EmployeeTableProps) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const departments = ['All', 'HR', 'Engineering', 'Sales', 'Marketing', 'Finance', 'Operations'];

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (department !== 'All') params.append('department', department);

      const response = await fetch(`/api/employees?${params}`);
      if (response.ok) {
        const data = await response.json();
        setEmployees(data);
      } else {
        toast.error('Failed to fetch employees');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      toast.error('Error fetching employees');
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchEmployees();
  }, [search, department]);

  // Delete employee
  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/employees/${id}`, { method: 'DELETE' });
      if (response.ok) {
        toast.success('Employee deleted successfully');
        await fetchEmployees();
        setDeleteConfirm(null);
      } else {
        toast.error('Failed to delete employee');
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Error deleting employee');
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with search and filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-slate-600 bg-slate-800 pl-8 text-white placeholder:text-slate-500"
            />
          </div>

          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger className="w-40 border-slate-600 bg-slate-800 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="border-slate-600 bg-slate-800">
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept} className="text-white">
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={onAdd}
          className="gap-2 bg-green-600 text-white hover:bg-green-700 md:w-auto"
        >
          <Plus className="h-4 w-4" />
          Add Employee
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-slate-700 bg-slate-900 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-800">
            <TableRow className="border-slate-700">
              <TableHead className="text-slate-300">Name</TableHead>
              <TableHead className="text-slate-300">Email</TableHead>
              <TableHead className="text-slate-300">Department</TableHead>
              <TableHead className="text-slate-300">Phone</TableHead>
              <TableHead className="text-right text-slate-300">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow className="border-slate-700">
                <TableCell colSpan={5} className="text-center text-slate-400 py-8">
                  Loading employees...
                </TableCell>
              </TableRow>
            ) : employees.length === 0 ? (
              <TableRow className="border-slate-700">
                <TableCell colSpan={5} className="text-center text-slate-400 py-8">
                  No employees found
                </TableCell>
              </TableRow>
            ) : (
              employees.map((employee) => (
                <TableRow key={employee._id} className="border-slate-700 hover:bg-slate-800">
                  <TableCell className="text-white font-medium">{employee.fullName}</TableCell>
                  <TableCell className="text-slate-300">{employee.email}</TableCell>
                  <TableCell className="text-slate-300">{employee.department}</TableCell>
                  <TableCell className="text-slate-300">{employee.phoneNumber}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-slate-300">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="border-slate-600 bg-slate-800 text-white"
                      >
                        <DropdownMenuItem
                          onClick={() => onEdit(employee)}
                          className="cursor-pointer"
                        >
                          <Edit2 className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeleteConfirm(employee._id)}
                          className="cursor-pointer text-red-500"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent className="border-slate-600 bg-slate-800">
          <AlertDialogTitle className="text-white">Delete Employee</AlertDialogTitle>
          <AlertDialogDescription className="text-slate-300">
            Are you sure you want to delete this employee? This action cannot be undone.
          </AlertDialogDescription>
          <div className="flex justify-end gap-3">
            <AlertDialogCancel className="border-slate-600 text-slate-300 hover:bg-slate-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
