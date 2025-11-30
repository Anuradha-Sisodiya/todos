import express from "express"
import cors from "cors";
// import "dotenv";
import dotenv from "dotenv";
import connectDB from "./Config/todoDb.js";
import todoRoute from "./Routes/todoRoute.js";

dotenv.config()

connectDB();

const app = express();

app.use(express.json())

const port= process.env.PORT||5000



app.use(cors());

app.use("/api/todo", todoRoute)
app.listen(port,()=>{
    console.log(`Server is running on ${port}....`)
})