import express from "express"
import cors from "cors"
import route from "./routes/routes.js"
import jwt from "jsonwebtoken"

const app = express()

app.use(express.json())
app.use(cors())

//all routes
app.use("/api/v1", route)




export default app;