import mongoose, { Schema } from "mongoose";

const CourseSchema = new Schema({
  course_name: String,
  course_duration: String,
  course_fee: Number,
  course_image: String,
  course_desc: String,
});

const Course =
  mongoose.models.Course || mongoose.model("Course", CourseSchema);

export default Course;
