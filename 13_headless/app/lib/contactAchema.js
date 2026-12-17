import mongoose, { Schema } from "mongoose";

const ContactSchema = new Schema({
  name: String,
  email: String,
  mobile: Number,
  address: String,
});

const Contact =
  mongoose.models.Contact || mongoose.model("Contact", ContactSchema);

export default Contact;
