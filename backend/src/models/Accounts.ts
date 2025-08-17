import mongoose, {Schema,Document} from "mongoose";
import User, { type IUser } from "./User.js";


interface IAccount extends Document{
  balance:number,
  user_id:IUser
}

const accountSchema = new Schema<IAccount>({
  balance: {type:Number,required:true},
  user_id:{type:Schema.Types.ObjectId,ref:User}
})

const accountModel = mongoose.model<IAccount>("Account",accountSchema)

export default accountModel
