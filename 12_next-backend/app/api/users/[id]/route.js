import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import User from "../../../lib/schema";



export async function DELETE(req, { params }) {
    const { id } = await params;
    try {
        await connectDB;
        const deleteUser = await User.findByIdAndDelete(id)

        if (!deleteUser) {
            return NextResponse.json({
                message: "User Not Found"
            })
        }

        return NextResponse.json({
            message: "Deleted User SuccessFully ",
            Deleted: deleteUser
        })


    } catch (error) {
        return NextResponse.json({
            message: error || "Not Deleted user !"
        })
    }
}

