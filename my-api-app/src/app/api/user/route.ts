import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const user = await res.json();

  return NextResponse.json(user);
}
