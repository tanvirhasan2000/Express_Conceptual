import { Request, Response } from "express";
import { Pool } from "pg";
import { authService } from "./auth.service.js";

const loginUser=async (req:Request,res:Response)=>{
    console.log("Auth Controller");
    try {
        const result = await authService.logUserIntoDb(req.body);
        const {refreshtoken}=result;
        res.cookie("refreshtoken",refreshtoken,{
            secure:false,// http->false 
            httpOnly:true,// prevent xss attack 
            sameSite:"lax", //"none","strict"->only provided site , "lax"->csrf 
            // maxAge:
            path: "/",
            domain:"localhost",
        })
        res.status(200).json({
            success:true,
            message:"User Login SuccessFully...",
            data:result
        })
        
    }catch(error:any) {
    res.status(500).json({
      success:false,
      message:error.message,
      error:error,
    })}

}
const refreshToken={

}
export const authController={
    loginUser,refreshToken
}
