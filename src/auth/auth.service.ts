import bcrypt from "bcryptjs";
import { pool } from "../db/index.js";
import jwt from "jsonwebtoken";


const logUserIntoDb = async(payload:{email:string , password:string})=>{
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
        email:user.rows[0].email
    }
    // generating jwt token 
    const accessToken = jwt.sign(jwtPayload,"sfasdf",{
        expiresIn:"1d",
    });
    

      return accessToken;
}
export const authService = {
    logUserIntoDb
}