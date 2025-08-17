import mongoose, { Schema, Document } from "mongoose";
import User, {} from "./User.js";
const accountSchema = new Schema({
    balance: { type: Number, required: true },
    user_id: { type: Schema.Types.ObjectId, ref: User }
});
const accountModel = mongoose.model("Account", accountSchema);
export default accountModel;
//# sourceMappingURL=Accounts.js.map