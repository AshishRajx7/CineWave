import { User } from '../models/user.model.js';
import bcryptjs from 'bcryptjs';
import { generateAccessToken } from '../utils/generateTokens.js';

export async function signup(req, res) {
    try {
        const { email, username, password } = req.body;
        if (!email || !password || !username) {
            return res.status(400).json({ success: false, error: "All fields are required" });
        }

        // using regular expression
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ success: false, error: "Invalid email address" });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, error: "Password should be at least 6 characters" });
        }

        const existingUserByEmail = await User.findOne({ email });

        if (existingUserByEmail) {
            return res.status(400).json({ success: false, error: "User with this email already exists" });
        }

        const existingUserByUsername = await User.findOne({ username });

        if (existingUserByUsername) {
            return res.status(400).json({ success: false, error: "User with this username already exists" });
        }

        // ENCRYPT THE PASSWORD
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const PROFILE_PICS = [
            "/avatar1.png", "/avatar2.png", "/avatar3.png"
        ];
        const image = PROFILE_PICS[Math.floor(Math.random() * PROFILE_PICS.length)];

        const newUser = new User({
            email,
            password: hashedPassword,
            username,
            image
        });

        generateAccessToken(newUser._id, res);
        await newUser.save();

        // HIDE PASSWORD FROM RESPONSE
        res.status(201).json({
            success: true,
            user: {
                ...newUser._doc,
                password: ""
            }
        });

    } catch (error) {
        console.log("Error in signup controller", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

// Login route
export async function login(req, res) {
    try{
        const{email,password} =req.body;

        if(!email || !password){
            return res.status(400).json({success:false, message:"All fields are required"});
        }
        const user = await User.findOne({email:email})
        if(!user){
            return res.status(404).json({success:false, message:"Invalid Credentials"});
        }
        const ispasswordCorrect = await bcryptjs.compare(password, user.password);
        if(!ispasswordCorrect){
            return res.status(400).json({success:false, message:"Invalid Credentials"});
        }

        generateAccessToken(user._id, res);
        res.status(201).json({
            success: true,
            user: {
                ...user._doc,
                password: ""
            }
        });

    }catch(error){
        console.log("Error in login controller", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

// Logout route
export async function logout(req, res) {
    try{
        res.clearCookie("jwt-netflix"); //name in mongoDB
        res.status(200).json({ success: true, message: "Logged out successfully" });
    }catch(error){
        console.log("Error in logout controller", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}


export async function authCheck(req,res) {
    try{
        res.status(200).json({ success: true, user: req.user });
    }catch(error){
        console.log("Error in authCheck controller", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}