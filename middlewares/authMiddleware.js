import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import rolePermissions from "../config/rolePermissions.js";

dotenv.config();

const SECRET_KEY = process.env.JWT_SECRET; 

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({
      message: "Authorization header missing"
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token missing"
    });
  }

  try {
    const user = jwt.verify(token, SECRET_KEY);

    req.user = user
    //Role Authenticaton
    if(!user || !user.role){
      return res.status(401).json({
        message: "User role not found in the token"
      })
    }

    const method = req.method;
    const allowedRoles = rolePermissions[method];

    if(!allowedRoles){
      return res.status(403).json({
        message: "Access rule not defined for this request"
      })
    }

    if(!allowedRoles.includes(user.role)){
      return res.status(403).json({
        message: "Access denied for your role"
      })
    }
    //Validating Price is not String
    if(req.body){
      const { price } = req.body;

      if(typeof price !== "number"){
        return res.status(400).json({
          message: "Price must be a number"
        })
      }
    }

    next(); 

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

export default authenticateToken;
