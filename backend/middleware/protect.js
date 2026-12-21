import jwt from "jsonwebtoken"
import User from "../models/user.models.js"

const protect = async (req,res,next)=>{
    try {
        const token = req.cookies.token
        if(!token){
            return res.status(401).json({message:"Unauthorized"})
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await User.findById(decoded.userId)
        if(!user){
            return res.status(404).json({message:"user not found"})
        }
        req.user = user
        next()
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({message:"Unauthorized"})
        }
        return res.status(500).json({message:`protect error ${error.message}`})
    }
}

export default protect