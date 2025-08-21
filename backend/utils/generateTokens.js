import jwt from "jsonwebtoken";
import { ENV_VARS } from "../config/envVars.js";

export const generateAccessToken = (userId,res) => {
    const token =jwt.sign({userId},ENV_VARS.JWT_SECRET,{expiresIn:"15d"});

    res.cookie("jwt-netflix",token,{
        maxAge:15*24*60*60*1000,  // 15 days in milliseconds
        httpOnly:true, // cookie cannot be accessed by client side javascript
        secure:ENV_VARS.NODE_ENV !== "development",
        sameSite:"strict" // cookie will only be sent in a first-party context hence no forgery
    });

    return token;
}