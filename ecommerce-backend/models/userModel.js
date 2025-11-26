import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, // hashed
  avatar: { type: String, default: "" },
  role: { type: String, enum: ["user","admin"], default: "user" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
