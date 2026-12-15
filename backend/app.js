const express = require("express");
const cors = require("cors")
const cookieParser = require("cookie-parser");

const api = require("./routes/api")
const testRoutes = require("./routes/testing")
const userRoutes = require("./routes/users")
const authRoutes = require("./routes/auth")
const adminRoutes = require("./routes/admin")

const db = require("./util/db")

const app = express();

app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}))

app.use(express.json());
app.use(cookieParser());  

app.use("/api_v1", api)
app.use("/api_v1/testing", testRoutes)
app.use("/api_v1/users", userRoutes)
app.use("/api_v1/auth", authRoutes)
app.use("/api_v1/admin", adminRoutes)

async function ConnectDB(){
  try{
    await db.authenticate()
    await db.sync();

    console.log("\nSuccessfully Connected to the Database!");


    // Development ONLY ---
    // await db.sync({ alter: true });
    // -------------------------
    
    app.listen(3000)

    console.log("-----------------------------------")
    console.log("Server is running at http://localhost:3000");
    console.log("-----------------------------------")


  } catch ( err ) {
    console.log("Failed Connecting to the Database", err);
  }
}

ConnectDB();