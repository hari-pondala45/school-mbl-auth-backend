import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  idNumber: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["STUDENT", "EMPLOYEE", "TRANSPORT"],
    required: true
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
