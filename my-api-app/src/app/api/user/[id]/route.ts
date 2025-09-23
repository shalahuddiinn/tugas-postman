import { NextResponse } from 'next/server';

type Params = {
    params: {
        id: string;
    };
};

export async function GET(request: Request, { params }: Params) {
    try {
        const { id } = params;
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            cache: "no-store",  
        });

        if (!res.ok) {
            return NextResponse.json(
                { error: `User dengan id ${id} tidak ditemukan` },
                { status: res.status }
            );
        }

        const user = await res.json();
        const data = {
            id: user.id,
            name: user.name,
            username: user.username,
            address: {
                street: user.address.street,
                city: user.address.city
            },
            phone: user.phone
        }
        return NextResponse.json(data, { status: 200 });
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || 'Terjadi kesalahan server' },
            { status: 500 }
        );
    }
}