import User from "../model/model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const findUser = await User.findOne({ email });

        if (!findUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, findUser.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "User and password doesn't matter" });
        }

        return res.json({ message: "Successfully logged in" });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const signUp = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const existUser = await User.findOne({ email });

        if (existUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });
        console.log(newUser)

        await newUser.save();
        console.log(newUser)
        const token = jwt.sign(
            {
                id: newUser._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.ACCESS_TOKEN_EXPIRY
            }
        );
        console.log(token)


        return res.status(201).json({
            message: "User successfully registered",
            user: {
                name: newUser.name,
                email: newUser.email
            },
            token
        });
      

    } catch (error) {
        console.error("MongoDB data saving error:", error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};