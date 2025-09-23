import { NextResponse } from 'next/server';

export async function GET(request: Request) {

  const postsRes = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await postsRes.json();

  const usersRes = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await usersRes.json();

  const data = posts.map((post: any) => {
    const user = users.find((u: any) => u.id === post.userId);
    return {
      username: user ? user.username : 'Unknown', 
      id: post.id,
      title: post.title,
      body: post.body,
      userId: post.userId,
    };
  });

  return NextResponse.json(data);
}
