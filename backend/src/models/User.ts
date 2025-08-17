import mongoose, {Schema,Document} from "mongoose";

export interface IUser extends Document {
  username: String,
  password: String,
  firstName: String,
  lastName: String
}

const userSchema = new Schema<IUser>({
  username : {type:String,required:true,unique:true,minLength:3,maxLength:12},
  firstName: {type:String,required:true},
  lastName: {type:String,required:true},
  password: {type:String,required:true},

})

const User =  mongoose.model<IUser>("User",userSchema)

export default User;