import User from "../model/model.js"
import bcrypt from "bcrypt"

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const findUser = await User.findOne({ email });

        if (!findUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, findUser.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        return res.json({ message: "Successfully logged in" });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const signUp = async (req, res) => {
    const { name, email, password } = req.body;
 
    try {
        if (!name || !email || password) {
            return res.status(404).json({
                message: "All field required"})
        }

        const existUser = await User.findone({ email })
        
        if (existUser) {
            return res.status(400).json({message:"User already exist"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })
        console.log(newUser)
        await newUser.save()
        
         res.json({message:"Successfull Sign Up"})
    } catch (error) {
        console.error("Mongo DB data saving error", error)

    }
    
}
