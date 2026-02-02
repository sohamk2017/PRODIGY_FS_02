import { connectDB } from '@/lib/db';
import { Employee } from '@/lib/models';
import { isAuthenticated } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';
import { Types } from 'mongoose';

// PUT - Update employee
export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    // Check authentication
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Validate MongoDB ID
    if (!Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ error: 'Invalid employee ID' }, { status: 400 });
    }

    await connectDB();

    const data = await req.json();

    // Check if email exists for another employee
    if (data.email) {
      const existingEmployee = await Employee.findOne({
        email: data.email,
        _id: { $ne: params.id },
      });

      if (existingEmployee) {
        return NextResponse.json({ error: 'Email already exists' }, { status: 409 });
      }
    }

    // Update employee
    const updatedEmployee = await Employee.findByIdAndUpdate(params.id, data, {
      new: true,
      runValidators: true,
    });

    if (!updatedEmployee) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }

    return NextResponse.json(updatedEmployee, { status: 200 });
  } catch (error) {
    console.error('Update employee error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Delete employee
export async function DELETE(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    // Check authentication
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Validate MongoDB ID
    if (!Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ error: 'Invalid employee ID' }, { status: 400 });
    }

    await connectDB();

    // Delete employee
    const deletedEmployee = await Employee.findByIdAndDelete(params.id);

    if (!deletedEmployee) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Employee deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Delete employee error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
