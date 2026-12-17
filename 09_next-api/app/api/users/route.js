import { NextResponse } from "next/server";
import connectDB from "../../lib/db";
import User from "../../lib/schema";

/// GET all users
export async function GET() {
    await connectDB();
    try {
        const users = await User.find({});
        return NextResponse.json({
            message: "success",
            data: users
        })

    } catch (error) {
        return NextResponse.json({
            message: error
        })
    }
}

/// Post
export async function POST(request) {
    try {
        await connectDB();
        const body = await request.json();
        const { name, email, phone, address } = body;
        await User.create({
            name,
            email,
            phone,
            address
        })

        return Response.json(
            {
                message: "User Added Succesly"
            },
            {
                status: 201
            }
        )
    } catch (error) {
        return NextResponse.json(
            {
                message: error.message
            },
            {
                status: 500
            }
        )
    }
}