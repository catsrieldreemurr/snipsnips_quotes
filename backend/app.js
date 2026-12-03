const express = require("express");
const cors = require("cors")

const api = require("./routes/api")
const testRoutes = require("./routes/testing")
const userRoutes = require("./routes/users")

const db = require("./util/db")

const app = express();

app.use(cors({
  origin: "http://localhost:5173", // Replace with whatever port your React app runs on!
  credentials: true
}))
app.use(express.json())

app.use("/api_v1", api)
app.use("/api_v1/testing", testRoutes)
app.use("/api_v1/users", userRoutes)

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