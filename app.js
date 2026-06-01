import express from "express"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors())


app.post("/login", (req, res) => {
    const { email, password } = req.body;

    console.log("Login request:", email, password);

    res.json({ message: "Login successful" });
});

app.post("/signup", (req, res) => {
    const { name, email, password } = req.body;
    console.log("Signup request", name, email, password)

    res.json({message: "Successfully signup"})
})





export default app;