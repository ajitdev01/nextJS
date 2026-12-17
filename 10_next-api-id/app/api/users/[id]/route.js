import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import User from "../../../lib/schema";



//// DELETE USER
export async function DELETE(req, { params }) {
    await connectDB();
    const { id } = await params;
    try {
        const deleteUser = await User.findByIdAndDelete(id);
        if (!deleteUser) {
            return NextResponse.json({
                message: "User Not Found"
            })
        }

        return NextResponse.json({
            message: "User Delete SuccessFully"
        })


    } catch (error) {
        return NextResponse.json({
            message: error
        })
    }

}

//// UPDATE USER


export async function PUT(req, { params }) {
    try {
        const { id } = await params;

        const body = await req.json();
        const { name, email, phone, address } = body;

        const updateUser = await User.findByIdAndUpdate(
            id,
            { name, email, phone, address },
            { new: true }
        )

        if (!updateUser) {
            return NextResponse.json({
                message: "User Not Found"
            })
        }

        return NextResponse.json({
            message: "Updated SuccessFully",
            user: updateUser
        })

    } catch (error) {
        return NextResponse.json(
            { message: error.message || " Somting Is Wrong" },
            { status: 500 }
        )
    }
}