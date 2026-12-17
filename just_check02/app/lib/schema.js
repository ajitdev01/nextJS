import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    userId: Number,
    name: String,
    email: String,
    phone: Number,
    address: String,
});

const User =
    mongoose.models.User || mongoose.model("User", userSchema);

export default User;