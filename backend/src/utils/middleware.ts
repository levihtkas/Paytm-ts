import { JWT_SECRET } from "../config.js";
import jwt from "jsonwebtoken"
import type { Request,Response,NextFunction } from "express";

export const authMiddleware = (req:Request,res:Response,next:NextFunction)=>{
  try{
    const authHeader = req.headers.authorization as string;


    if (!authHeader ||!authHeader.startsWith('Bearer')) {
      return res.status(403).json({})
    }

    const token = authHeader!.split(' ')[1];
    try{
      if(!token) return
      const decoded = jwt.verify(token,JWT_SECRET);
      //@ts-ignore
      req.userId = decoded.id;
      next()

    } catch(err){
      console.log(err)
      return res.status(403).json({})
    }

  } catch(err) {
    console.log(err)
  }
  

}
