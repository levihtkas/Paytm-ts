import mongoose, { Schema, Document } from "mongoose";
const userSchema = new Schema({
    username: { type: String, required: true, unique: true, minLength: 3, maxLength: 12 },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    password: { type: String, required: true },
});
const User = mongoose.model("User", userSchema);
export default User;
//# sourceMappingURL=User.js.map