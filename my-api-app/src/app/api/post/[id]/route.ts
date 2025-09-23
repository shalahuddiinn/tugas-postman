import { NextResponse } from "next/server";

type Params = {
  params: { id: string };
};

export async function GET(request: Request, { params }: Params) {
  try {
    const { id } = params;

    const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!postRes.ok) {
      return NextResponse.json({ error: "post not found" }, { status: 404 });
    }
    const post = await postRes.json();

    const usersRes = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await usersRes.json();

    const data = [post].map((p: any) => {
      const user = users.find((u: any) => u.id === p.userId);
      return {
        username: user ? user.username : "Unknown",
        id: p.id,
        title: p.title,
        body: p.body,
        userId: p.userId,
      };
    });

    return NextResponse.json(data[0]);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 });
  }
}
