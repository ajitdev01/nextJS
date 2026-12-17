
"use server"

import { revalidatePath } from "next/cache";
import connectDB from "../../lib/db"
import User from "../../lib/schema";



export async function createUser(formData) {
  try {
    await connectDB();
    let userId;

    do {
      userId = Math.floor(10000 + Math.random() * 90000);
    } while (await User.exists({ userId }));

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const address = formData.get("address");

    await User.create({
      userId,
      name,
      email,
      phone,
      address
    })

    revalidatePath("/users");

    return {
      success: true,
      message: "User Added SuccessFully !"
    }


  } catch (error) {
    return {
      success: false,
      message: error || "Error !"
    }
  }
}




export async function getUserById(userId) {
  try {
    await connectDB();

    const user = await User.findOne({ userId });
    // const user = await User.fin({ userId });

    if (!user) {
      return {
        success: false,
        message: "User Not Found!"
      };
    }

    return {
      success: true,
      message: "User Found Successfully!",
      user: user
    };

  } catch (error) {
    return {
      success: false,
      message : "Error "
    };
  }
}