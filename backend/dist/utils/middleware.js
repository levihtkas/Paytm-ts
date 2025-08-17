import { JWT_SECRET } from "../config.js";
import jwt from "jsonwebtoken";
export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer')) {
            return res.status(403).json({});
        }
        const token = authHeader.split(' ')[1];
        try {
            if (!token)
                return;
            const decoded = jwt.verify(token, JWT_SECRET);
            //@ts-ignore
            req.userId = decoded.id;
            next();
        }
        catch (err) {
            console.log(err);
            return res.status(403).json({});
        }
    }
    catch (err) {
        console.log(err);
    }
};
//# sourceMappingURL=middleware.js.map