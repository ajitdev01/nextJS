// import { NextResponse } from "next/server";
// import connectDB from "../../lib/db";
// import User from "../../lib/schema";


// export async function GET() {
//     try {
//         await connectDB();

//         const allUsers = await User.find();

//         if (!allUsers) {
//             return NextResponse.json({
//                 message: "Not Found Users"
//             })
//         }

//         return NextResponse.json(
//             {
//                 message: "Success",
//                 data: allUsers
//             },
//             {
//                 status: 200
//             }
//         )
//     } catch (error) {
//         return NextResponse.json({
//             message: error || "Not Found Users !"
//         })
//     }
// }


// export async function POST(req) {
//     try {
//         await connectDB();

//         const body = await req.json();
//         const { name, email, phone, address } = body;

//         const cretaeUser = await User.create(
//             {
//                 name,
//                 email,
//                 phone,
//                 address
//             }
//         )

//         if (!cretaeUser) {
//             return NextResponse.json({
//                 message: "User Not Added"
//             })
//         }


//         return NextResponse.json({
//             message: "User Added SuccessFully !",
//             data: cretaeUser
//         })

//     } catch (error) {
//         return NextResponse.json({
//             message: error || "User Not Added !"
//         })
//     }

// }



"use server"
import { revalidatePath } from "next/cache";
import connectDB from "../../lib/db"
import User from "../../lib/schema";






export async function createUser(formData) {
    try {
        await connectDB();

        const name = formData.get("name");
        const email = formData.get("email");
        const phone = formData.get("phone");
        const address = formData.get("address");

        await User.create(
            {
                name,
                email,
                phone,
                address
            }
        )

        revalidatePath("/")
        return {
            success: true,
            message: "User Added SuccessFully !"
        }



    } catch (error) {
        return {
            success: false,
            message: "Got Error"
        }
    }
}