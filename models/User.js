import { Schema, model } from "mongoose";
import { hash } from "bcryptjs";

const userSchema = new Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

// Hash password before save
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await hash(this.password, 10);
});

export default model("User", userSchema);
