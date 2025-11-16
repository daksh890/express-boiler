import { Request, Response, NextFunction } from "express";
import { verifyJwt } from "../utils/jwt";

export interface AuthRequest extends Request {
  user?: any;
}
export function authMiddleware(req:AuthRequest, res:Response, next:NextFunction) {
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Missing or invalid Authorization header" });
    }
    const token = authHeader.split(" ")[1];
    try{
        const decoded = verifyJwt(token);
        req.user = decoded;
        next();
    } catch (err) {
        return  res.status(401).json({ message: "Invalid or expired token" });
    }
}