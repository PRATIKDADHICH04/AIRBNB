import dotenv from "dotenv"
dotenv.config()

import express from "express"
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.route.js"
import cookieParser from "cookie-parser"

import cors from "cors"
import userRouter from "./routes/user.route.js"
import listingRouter from "./routes/listing.route.js"
import bookingRouter from "./routes/booking.route.js"
import adminRouter from "./routes/admin.route.js"

const port = process.env.PORT || 6000
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173"

let app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: frontendUrl,
    credentials:true
}))

app.use("/api/auth", authRouter )
app.use("/api/user", userRouter )
app.use("/api/listing",listingRouter )
app.use("/api/booking",bookingRouter )
app.use("/api/admin", adminRouter )


const startServer = async () => {
    await connectDb()
    app.listen(port, () => {
        console.log(`server started on port ${port}`)
    })
}

startServer().catch((err) => {
    console.error("Failed to start server:", err?.message || err)
    process.exit(1)
})