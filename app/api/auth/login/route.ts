import { connectDB } from '@/lib/db';
import { Admin } from '@/lib/models';
import { signToken } from '@/lib/jwt';
import { NextRequest, NextResponse } from 'next/server';

const HARD_CODED_ADMIN = {
  email: "admin@example.com",
  password: "password123",
};

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // 🔹 Try to find admin
    let admin = await Admin.findOne({ email: normalizedEmail }).select('+password');

    // 🔹 If admin does NOT exist, create the hardcoded admin
    if (!admin) {
      if (
        normalizedEmail !== HARD_CODED_ADMIN.email ||
        password !== HARD_CODED_ADMIN.password
      ) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }

      admin = new Admin({
        email: HARD_CODED_ADMIN.email,
        password: HARD_CODED_ADMIN.password, // bcrypt will hash via pre-save
      });

      await admin.save();

      // re-fetch with password
      admin = await Admin.findOne({ email: normalizedEmail }).select('+password');
    }

    // 🔹 Compare password
    const isPasswordValid = await admin!.comparePassword(password);

    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // 🔹 Create JWT
    const token = signToken({
      id: admin!._id.toString(),
      email: admin!.email,
    });

    const response = NextResponse.json(
      {
        message: 'Login successful',
        admin: { id: admin!._id, email: admin!.email },
      },
      { status: 200 }
    );

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
