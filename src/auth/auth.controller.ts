import { Request, Response } from "express";
import { Pool } from "pg";
import { authService } from "./auth.service.js";
import cookieParser from "cookie-parser";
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
            path: "/",// home root 
            domain:"localhost",// domain site 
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
const generateToken=async (req:Request,res:Response)=>{
    console.log("Auth Controller");
    try {
        // const result = await authService.logUserIntoDb(req.body);
        // console.log(req.cookies.refreshtoken);
        const result = await authService.generateAccessToken(req.cookies.refreshtoken);
        res.status(200).json({
            success:true,
            message:"Access Token generated Successfully...",
            data:result
        })
        
    }catch(error:any) {
    res.status(500).json({
      success:false,
      message:error.message,
      error:error,
    })}

}
export const authController={
    loginUser,generateToken
}
