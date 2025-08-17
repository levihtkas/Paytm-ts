import { Router } from "express";
import accountModel from "../models/Accounts.js";
import { authMiddleware } from "../utils/middleware.js";
import transferMoney from "../utils/transferMoney.js";
export const accountRouter = Router();
accountRouter.get("/balance", authMiddleware, async (req, res) => {
    try {
        // @ts-ignore 
        const userid = req.userId;
        console.log(userid);
        const user = await accountModel.findOne({ user_id: userid }).select("balance");
        if (user) {
            res.status(200).json({ message: `Ur balance is ${user.balance}` });
        }
        else {
            res.status(404).json({ message: "User not found" });
        }
    }
    catch (err) {
        res.status(400).json({ message: "Bad syntax" });
    }
});
accountRouter.post("/transfer", authMiddleware, async (req, res) => {
    const { to, amount } = req.body;
    //@ts-ignore
    const from = req.userId;
    const message = await transferMoney(from, to, amount);
    if (message.message === "200") {
        res.status(200).json({ message: "Transfer successful" });
    }
    else if (message.message === "400") {
        res.status(400).json({ message: "Invalid Account" });
    }
    else if (message.message === "404") {
        res.status(404).json({ message: "Insufficent Balance" });
    }
    else {
        res.status(400).json({ message: "Transfer failed" });
    }
});
//# sourceMappingURL=account.js.map