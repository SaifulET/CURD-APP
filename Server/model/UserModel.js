import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/.+\@.+\..+/, "Please enter a valid email address"],
    },
    address: {type:String},
  }, { timestamps: true }); // Adds createdAt and updatedAt
  
  
  const User = mongoose.model("users", UserSchema);
  export default User;
