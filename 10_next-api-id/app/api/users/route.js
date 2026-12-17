import { NextResponse } from "next/server";
import connectDB from "../../lib/db"
import User from "../../lib/schema";



//// GET FUNCTION
export async function GET() {
    await connectDB();

    try {
        const users = await User.find();
        return NextResponse.json({
            message : true,
            data: users,
        })

    } catch (error) {
        return NextResponse.json({
            message: error
        })
    }
}

//// POST FUNCTION

export async function POST(req) {
    try {
        await connectDB();

        const body = await req.json();
        const { name, email, phone, address } = body;

        await User.create({ name, email, phone, address })

        return NextResponse.json(
            { message: "User Added Successfully" },
            { status: 201 }
        )


    } catch (error) {
        return NextResponse.json(
            {
                message: error.message || "Somting is Wrong Is POST "
            },
            {
                status: 500
            }
        )
    }
}