const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Models/User");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

// 🔹 REGISTER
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

// 🔹 LOGIN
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
            user: { id: user._id, name: user.name, email: user.email, role: user.role },
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// 🔹 LOGOUT (New Logic Added)
const logoutUser = async (req, res) => {
    try {
        // req.user humein authMiddleware se milega
        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // 1. Generate Logout Token (Includes detailed info)
        const logoutToken = jwt.sign(
            { 
                status: "logged_out",
                userName: user.name,
                userEmail: user.email,
                userRole: user.role,
                logoutTime: new Date()
            },
            JWT_SECRET,
            { expiresIn: "5m" } // Short expiry
        );

        // 2. Prepare Detailed Response
        return res.status(200).json({
            message: `${user.role === 'admin' ? 'Admin' : 'User'} logged out successfully`,
            logoutToken,
            userDetails: {
                name: user.name,
                email: user.email,
                role: user.role,
                lastSessionEnd: new Date()
            }
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser,
    logoutUser, 
};