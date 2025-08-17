import { Router } from "express";
import { addToBloom, mightExist } from "../utils/BloomFilter.js";
import { z } from "zod";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { JWT_SECRET } from "../config.js";
import bcrypt from "bcrypt";
import { authMiddleware } from "../utils/middleware.js";
import accountModel from "../models/Accounts.js";
const updateObj = z.object({
    username: z.string(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    password: z.string().optional()
});
const signupObj = z.object({
    username: z.string().min(3).max(12),
    password: z.string(),
    firstName: z.string(),
    lastName: z.string()
});
const signinObj = z.object({
    username: z.string().min(3).max(12),
    password: z.string()
});
const userRouter = Router();
// userRouter.get("/",(req,res)=>{
//   res.json("user route got hit ")
// })
userRouter.post("/signup", async (req, res) => {
    try {
        const data = req.body;
        const safeP = signupObj.safeParse(data);
        if (!safeP.success) {
            res.status(400).json({ message: "Failed", error: safeP.error });
            return;
        }
        const userExist = mightExist(safeP.data.username);
        if (userExist) {
            res.status(401).json({ message: "User aldready exist" });
        }
        const password = await bcrypt.hash(safeP.data.password, 10);
        safeP.data.password = password;
        const createUser = await User.create(safeP.data);
        addToBloom(safeP.data.username);
        // Need to generate token using JWT token  
        const token = jwt.sign({ id: createUser._id }, JWT_SECRET, { expiresIn: "1h" });
        const balance = Math.floor(Math.random() * (10000 - 10 + 1)) + 10;
        // const bal = 10 + Math.random()*10000
        const accountCreation = await accountModel.create({ user_id: createUser._id, balance: balance });
        if (accountCreation) {
            res.status(200).json({ message: `User signed up successfully with balance ${balance}`, token: token });
        }
        else {
            res.status(410).json({ message: "User account not created", token: token });
        }
    }
    catch (err) {
        console.log("Error");
    }
});
userRouter.post("/signin", async (req, res) => {
    try {
        const data = req.body;
        const safeP = signinObj.safeParse(data);
        if (!safeP.success) {
            res.status(400).json({ message: "Failed", error: safeP.error });
            return;
        }
        const findUser = await User.findOne({ username: safeP.data.username });
        if (findUser) {
            const passCheck = await bcrypt.compare(safeP.data.password, findUser.password);
            if (passCheck) {
                const token = jwt.sign({ id: findUser._id }, JWT_SECRET, { expiresIn: "1h" });
                res.status(200).json({ token: token });
            }
            else {
                res.status(403).json({ message: "Unauthorized access" });
            }
        }
        else {
            res.status(404).json({ message: "User not found" });
        }
    }
    catch (err) {
        console.log("Error in Signining in");
    }
});
userRouter.post("/update", authMiddleware, async (req, res) => {
    const updateData = req.body;
    const safeP = updateObj.safeParse(updateData);
    try {
        if (safeP.success) {
            if (safeP.data.password) {
                const hashedPassword = await bcrypt.hash(safeP.data.password, 10);
                safeP.data.password = hashedPassword;
            }
            //@ts-ignore
            const updateUser = await User.updateOne({ _id: req.userId }, { $set: safeP.data });
            if (updateUser.matchedCount === 0) {
                return res.status(404).json({ message: "User not found" });
            }
            res.status(200).json({ message: "Updated the  User" });
        }
    }
    catch (err) {
        console.log(`Error state ${err}`);
        res.status(401).json({ message: "Error Updating the  User" });
    }
});
userRouter.get("/", async (req, res) => {
    try {
        const { filter } = req.query;
        const user = await User.find({
            $or: [{
                    firstName: { "$regex": filter }
                }, {
                    lastName: { "$regex": filter }
                }]
        }).select("-password");
        if (user.length === 0) {
            res.status(200).json({ message: "No users found" });
        }
        res.status(200).json(user);
    }
    catch (err) {
        console.log(err);
        res.status(400).json("Bad Request");
    }
});
export default userRouter;
//# sourceMappingURL=user.js.map