import mongoose, { Document } from "mongoose";
import { type IUser } from "./User.js";
interface IAccount extends Document {
    balance: number;
    user_id: IUser;
}
declare const accountModel: mongoose.Model<IAccount, {}, {}, {}, mongoose.Document<unknown, {}, IAccount, {}, {}> & IAccount & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default accountModel;
//# sourceMappingURL=Accounts.d.ts.map