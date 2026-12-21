import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/index.js";
import { pool } from "../db/index.js";
import { Role } from "../types/index.js";


const auth = (...roles:Role[] ) => {

    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            //check if the token exists 
        // token verify 
        // user exists 
        // user active 
        const token = req.headers.authorization
        if (!token) {
            return res.status(401).json({
                success: true,
                message: "UnAuthorized"
            })
        }
        const decode = jwt.verify(token as string, config.secret) as JwtPayload;
        const user = await pool.query(`
        SELECT * FROM users   WHERE email=$1
        `, [decode.email]);

        if (user.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            })
        }
        if (!user.rows[0].is_active) {
            return res.status(403).json({
                success: false,
                message: "Forbidden !"
            })
        }
        // roles =["admin",agent,user ]
        if(roles.length && !roles.includes(user.rows[0].role)){
            return res.status(401).json({
                success: false,
                message: "Unauthorized access !"
            })
        }
        req.user = decode
        next();
        } catch (error) {
            next(error)
        }
    }
}
export default auth;