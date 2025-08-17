import express from "express";
import connectDB from "./db.js";
import mainRoutes from "./routes/mainRoutes.js";
import userRouter from "./routes/user.js";
import cors from "cors";
import { accountRouter } from "./routes/account.js";
const app = express();
app.use(express.json());
app.use(cors());
connectDB();
app.use("/api/v1", mainRoutes);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/accounts", accountRouter);
app.listen(3000, () => { console.log("listening in port 3000"); });
//# sourceMappingURL=index.js.map