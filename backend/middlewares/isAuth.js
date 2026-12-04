
import jwt from "jsonwebtoken"
const isAuth=async (req,res,next)=>{
    try {
      const token = req.cookies?.token
      if(!token){
        return res.status(401).json({message:"Authentication required"})
      }

      let verifyToken
      try {
        verifyToken = jwt.verify(token,process.env.JWT_SECRET)
      } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError" || error.name === "NotBeforeError") {
          return res.status(401).json({message:"Session is invalid or expired"})
        }
        throw error
      }

      if (!verifyToken?.userId) {
        return res.status(401).json({message:"Session is invalid"})
      }
      req.userId = verifyToken.userId
      next()
    } catch (error) {
        console.error("Authentication middleware error:", error)
        return res.status(500).json({message:"Authentication service error"})
    }
}
export default isAuth
