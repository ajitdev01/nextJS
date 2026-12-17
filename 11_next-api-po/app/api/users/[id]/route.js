import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import User from "../../../lib/schema";



//// My Logic
// export async function DELETE(req, { params }) {
//     await connectDB();
//     const { id } = await params;

//     const Userfind = User.findById(id);

//     if (!Userfind) {
//         return NextResponse.json(
//             {
//                 message: "User Not Found "
//             },
//             { status: 404 })
//     }

//     try {
//         const deleteUser = await User.findByIdAndDelete(id);

//         if (!deleteUser) {
//             return NextResponse.json({
//                 message: "User Not Found"
//             })
//         }

//         return NextResponse.json({
//             message: "User delete SuccessFully !"
//         })
//     } catch (error) {
//         return NextResponse.json({
//             message: error.message || "Error By Delete Method"
//         })
//     }

// }



//// Ai  Logic

export async function DELETE(req, { params }) {
    try {
        await connectDB();

        const { id } = await params;

        const userFind = await User.findById(id);

        if (!userFind) {
            return NextResponse.json(
                { message: "User Not Found" },
                { status: 404 }
            );
        }

        await User.findByIdAndDelete(id);

        return NextResponse.json(
            { message: "User Deleted Successfully!" },
            { status: 200 }
        );

    } catch (error) {
        return NextResponse.json(
            { message: error.message || "Delete Failed" },
            { status: 500 }
        );
    }
}


//// PUT my Logic
export async function PUT(req, { params }) {
    const { id } = await params;

    try {
        await connectDB();

        const userFind = await User.findById(id);

        if (!userFind) {
            return NextResponse.json({
                message: "User Not Found !"
            })
        }

        const body = await req.json();
        const { name, email, phone, address } = body;

        const updateUser = await User.findByIdAndUpdate(
            id,
            {
                name,
                email,
                phone,
                address
            },
            {
                new: true
            }
        )

        if (!updateUser) {
            return NextResponse.json({
                message: "User Not Updated"
            })
        }

        return NextResponse.json(
            {
                message: "User Updated successFully !",
                data: updateUser
            },
            {
                status: 201
            }
        )



    } catch (error) {
        return NextResponse.json(
            {
                message: error || "Error By Put Method"
            },
            {
                status: 500
            }
        )
    }
}


//// PATCH my logic

export async function PATCH(req, { params }) {
    try {
        await connectDB();

        const { id } = await params;

        const userFind = await User.findById(id);
        
        if(!userFind){
            return NextResponse.json({
                message : "User Not Found"
            })
        }

        const body = await req.json();
        const updateUser = await User.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true }
        )

        if (!updateUser) {
            return NextResponse.json({
                message: "User Not Updated !"
            })
        }

        return NextResponse.json(
            {
                message: "User Updated SuccessFully !",
                data: updateUser
            },
            { status: 201 }
        )

    } catch (error) {
        return NextResponse.json({
            message: error || "Error By PATCH method"
        })
    }
}