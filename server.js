
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoute.js";

dotenv.config({ path: "./.env" });

// Connect to MongoDB
connectDB();

const app = express();

//  Middleware
// app.use(cors({ origin: "http://localhost:5173","https://my-port-folio-ochre.vercel.app/"})); // React frontend
// app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://my-port-folio-ochre.vercel.app",
    ],
  })
);

//  Root test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

//  Check Resend API key loaded
console.log("RESEND_API_KEY =", process.env.RESEND_API_KEY);

//  Contact routes
app.use("/api/contact", contactRoutes);

//  Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
console.log(`Server running on port http://localhost:${PORT}`);
});
