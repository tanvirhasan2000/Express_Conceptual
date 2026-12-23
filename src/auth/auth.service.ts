import bcrypt from "bcryptjs";
import { pool } from "../db/index.js";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/index.js";


const logUserIntoDb = async(payload:{email:string , password:string})=>{
    console.log("login users:");
    // check user exist 
    // check password match , 
    // check user status (active)
    // generate token JWT 
    const {email,password }=payload;

    const user = await pool.query(
        `SELECT * FROM users WHERE email = $1`,
        [email]
      );
    if(user.rowCount===0){
        throw new Error("Invalid Credintials ");
    }
    const matchPassword = await bcrypt.compare(password,user.rows[0].password)
    if(!matchPassword){
        throw new Error("Invalid Credentials");
    }
    if(!user.rows[0].is_active){
        throw new Error("Access Denied .. ");
    }
    const jwtPayload = {
        id:user.rows[0].id,
        name:user.rows[0].name,
        email:user.rows[0].email,
        role:user.rows[0].role
    }
    // generating jwt token 
    const accessToken = jwt.sign(jwtPayload,"sfasdf",{expiresIn:"1d"});
    const refreshtoken = jwt.sign(jwtPayload,config.refreshSecret,{expiresIn:"7D"})
    

      return {refreshtoken,accessToken} ;
}
const generateAccessToken =async(token:string)=>{
    
        if (!token) {
            throw new Error("Unauthorized access");
        }
        const decode = jwt.verify(token, config.refreshSecret) as JwtPayload;
        const user = await pool.query(`
        SELECT * FROM users   WHERE email=$1
        `, [decode.email]);

        if (user.rowCount === 0) {
            throw new Error("User not found..");
        }
        if (!user.rows[0].is_active) {
            throw new Error("Forbidden !");
        }
        const jwtPayload = {
        id:user.rows[0].id,
        name:user.rows[0].name,
        email:user.rows[0].email,
        role:user.rows[0].role
    }
    // generating jwt token 
    const accessToken = jwt.sign(jwtPayload,"sfasdf",{expiresIn:"1h"});
    return {accessToken};
}
export const authService = {
    logUserIntoDb,generateAccessToken
}