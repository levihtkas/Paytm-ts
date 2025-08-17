import { Schema } from "mongoose";
export default function transferMoney(fromUserId: Schema.Types.ObjectId, toUserId: Schema.Types.ObjectId, money: number): Promise<{
    message: string;
}>;
//# sourceMappingURL=transferMoney.d.ts.map