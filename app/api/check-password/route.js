// import { connectDB } from "../../../lib/db";

import { connectDB } from "../../../lib/db";
import Login from "../../../models/Login";

// import Login from "../../../models/Login";

export async function POST(req) {
  await connectDB();

  const { password } = await req.json();
  const SECRET_PASSWORD = "888542";

  // Get IP and device info
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    req.headers.get("x-real-ip") ||
    "Unknown IP";

  const userAgent = req.headers.get("user-agent") || "Unknown Device";

  if (password === SECRET_PASSWORD) {
    // 🕒 Convert current time to Indian Standard Time (IST)
    const currentTime = new Date();
    const options = {
      timeZone: "Asia/Kolkata",
      hour12: true,
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };
    const indianTime = currentTime.toLocaleString("en-IN", options);

    // 🗄️ Store login info in MongoDB
    await Login.create({
      device: userAgent,
      ip,
      time: indianTime,
    });

    console.log("✅ Someone logged in at (IST):", indianTime);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({ success: false, message: "Wrong password!" }),
    { status: 401, headers: { "Content-Type": "application/json" } }
  );
}
