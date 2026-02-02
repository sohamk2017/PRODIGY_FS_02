import { connectDB } from '@/lib/db';
import { Employee } from '@/lib/models';
import { isAuthenticated } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

// GET all employees
export async function GET(req: NextRequest) {
  try {
    // Check authentication
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    // Get query parameters for search and filtering
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const department = searchParams.get('department') || '';

    // Build filter query
    const filter: any = {};

    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (department && department !== 'All') {
      filter.department = department;
    }

    const employees = await Employee.find(filter).sort({ createdAt: -1 });

    return NextResponse.json(employees, { status: 200 });
  } catch (error) {
    console.error('Get employees error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST - Create new employee
export async function POST(req: NextRequest) {
  try {
    // Check authentication
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const data = await req.json();

    // Validate required fields
    const { fullName, email, phoneNumber, department } = data;

    if (!fullName || !email || !phoneNumber || !department) {
      return NextResponse.json(
        { error: 'Missing required fields: fullName, email, phoneNumber, department' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 409 });
    }

    // Create new employee
    const newEmployee = new Employee({
      fullName,
      email,
      phoneNumber,
      department,
      position: data.position || 'Staff',
      salary: data.salary || 0,
      dateOfJoining: data.dateOfJoining || new Date(),
    });

    await newEmployee.save();

    return NextResponse.json(newEmployee, { status: 201 });
  } catch (error) {
    console.error('Create employee error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
