import { NextResponse } from "next/server";
import connectDB from "../../lib/db";
import User from "../../lib/schema";



//// GET FUNCTION
export async function GET() {
    await connectDB();

    try {
        const Users = await User.find();
        return NextResponse.json({
            messagen: "Success",
            data: Users
        })

    } catch (error) {
        return NextResponse.json({
            message: error || "Error By Get Function"
        })
    }
}


//// POST FUNCTION

export async function POST(req) {
    try {
        await connectDB();

        const body = await req.json();
        const { name, email, phone, address } = body;

        await User.create({
            name,
            email,
            phone,
            address
        })

        return NextResponse.json(
            {
                message: "User Added SuccessFully !"
            },
            {
                status: 201
            }
        )

    } catch (error) {
        return NextResponse.json(
            {
                message: error.message || "Error By Post Method"
            },
            {
                status: 500
            }
        )
    }
}