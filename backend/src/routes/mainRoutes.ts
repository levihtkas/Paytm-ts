import  { Router } from "express";
import type { Request, Response } from "express";

const appRouter = Router()


appRouter.get("/",(req,res)=>{
  res.json("Hey buddy nice hit")
})

appRouter.post("/",(req:Request,res)=>{
  const jk = req.body;
  res.json("Hey post hit")
})

export default appRouter