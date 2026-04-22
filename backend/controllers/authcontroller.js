const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Models/User");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

// 1. Register Logic (Already Correct)
const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({ message: "Email already registered." });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const userRole = role === "admin" ? "admin" : "user";
        const newUser = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            role: userRole,
        });
        return res.status(201).json({
            message: "Registration successful.",
            user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role },
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 2. Login Logic (Aapka fix kiya hua code - No changes)
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials." });
        }
        
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            role: user.role,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// 3. Logout Logic (The Fix)
const logoutUser = async (req, res) => {
    try {
        // JWT stateless hai, isliye sirf success response bhej rahe hain
        // Asli token "expiry" frontend pe localStorage.clear() se hogi
        return res.status(200).json({ 
            success: true,
            message: "Logged out successfully. Session info cleared." 
        });
    } catch (error) {
        return res.status(500).json({ message: "Logout error" });
    }
};

module.exports = { registerUser, loginUser, logoutUser };