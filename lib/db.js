import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  try {
    await mongoose.connect("mongodb+srv://root:9939357285@cluster0.5ah66bf.mongodb.net/letter-db?retryWrites=true&w=majority&appName=Cluster0");
    isConnected = true;
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
  }
};

