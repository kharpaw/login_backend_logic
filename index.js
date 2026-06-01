import connectUser from "./DB/connect.js"
import app from "./app.js"
import dotenv from "dotenv"

dotenv.config()
const PORT = process.env.PORT

connectUser()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running at: http://localhost:${PORT}`)
        })
    })
    .catch((err) => {
        console.log("DB connection error", err)
    })