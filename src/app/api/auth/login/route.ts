import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Simulate database for now (same as register)
const usersDb: any[] = []; // In a real app, this would be your D1 connection

// IMPORTANT: Replace with a strong, secret key in production
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    // Simulate fetching user from DB
    const user = usersDb.find(u => u.email === email);
    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // In a real application, you would fetch from D1 here:
    // const db = await getD1Instance(); // Placeholder for D1 connection
    // const user = await db.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
    // if (!user) { /* handle not found */ }
    // const isPasswordValid = await bcrypt.compare(password, user.password);

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' } // Token expires in 1 hour
    );

    return NextResponse.json({ message: 'Login successful', token, user: { id: user.id, email: user.email, name: user.name, role: user.role } }, { status: 200 });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
