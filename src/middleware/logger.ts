import { NextFunction , Request,Response } from "express";
import fs from "fs";
 const logger =async(req:Request,res:Response,next:NextFunction)=>{
    const log = `\nMethod: ${req.method}| URL: ${req.url}| Time: ${Date.now()} \n`
      fs.appendFile("logger.text",log,(err:any)=>{
        if (err) {
        console.error("Failed to write request log:", err);
      }
      })
      next();
}
export default logger;