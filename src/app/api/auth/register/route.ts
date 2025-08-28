import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid'; // For generating unique IDs

// Simulate database for now
const usersDb: any[] = []; // In a real app, this would be your D1 connection

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    // Simulate checking if user exists
    if (usersDb.find(user => user.email === email)) {
      return NextResponse.json({ message: 'User with this email already exists' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      name,
      role: 'client',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    usersDb.push(newUser); // Simulate saving to DB

    // In a real application, you would insert into D1 here:
    // const db = await getD1Instance(); // Placeholder for D1 connection
    // await db.prepare('INSERT INTO users (id, email, password, name, role) VALUES (?, ?, ?, ?, ?)')
    //   .bind(newUser.id, newUser.email, newUser.password, newUser.name, newUser.role)
    //   .run();

    return NextResponse.json({ message: 'User registered successfully', userId: newUser.id }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
