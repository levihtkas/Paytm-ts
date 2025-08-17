import mongoose, { Schema } from "mongoose";
import accountModel from "../models/Accounts.js";
export default async function transferMoney(fromUserId, toUserId, money) {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const sender = await accountModel.findOne({ user_id: fromUserId }).session(session);
        if (!sender || sender.balance < money) {
            return { message: "404" };
        }
        sender.balance -= money;
        await sender.save({ session });
        const reciver = await accountModel.findOne({ user_id: toUserId }).session(session);
        if (!reciver) {
            return { message: "400" };
        }
        reciver.balance += money;
        await sender.save({ session });
        await session.commitTransaction();
        return { message: "200" };
    }
    catch (err) {
        console.log(err);
        return { message: "400" };
    }
    finally {
        session.endSession();
    }
}
//# sourceMappingURL=transferMoney.js.map