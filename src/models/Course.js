import mongoose from "mongoose";

const   CourseSchema = new mongoose.Schema({
  
  title: {
    type: String,
    required: [true, "Название Курса не может быть пустой"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Описание Курса не может быть пустой"],
    trim: true,
  },
  cover: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  level: {
    type: Number,
    required: true,
    min: 1
  },
  userId: {
    type: Number,
    required: true,
    min: 0
  },

});


export default mongoose.model("Course" , CourseSchema)
