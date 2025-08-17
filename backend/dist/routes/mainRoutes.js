import { Router } from "express";
const appRouter = Router();
appRouter.get("/", (req, res) => {
    res.json("Hey buddy nice hit");
});
appRouter.post("/", (req, res) => {
    const jk = req.body;
    res.json("Hey post hit");
});
export default appRouter;
//# sourceMappingURL=mainRoutes.js.map