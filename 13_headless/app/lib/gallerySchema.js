import mongoose, { Schema } from "mongoose";

const GallerySchema = new Schema({
  gallery_title: String,
  gallery_image: String,
  gallery_desc: String,
});

const Gallery =
  mongoose.models.Gallery || mongoose.model("Gallery", GallerySchema);

export default Gallery;
