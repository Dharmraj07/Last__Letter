import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
  time: {
    type: String, // storing readable IST time
    required: true,
  },
  device: {
    type: String,
    required: true,
  },
  ip: {
    type: String,
  },
});

export default mongoose.models.Login || mongoose.model("Login", loginSchema);
