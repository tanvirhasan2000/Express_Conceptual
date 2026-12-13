import { Request, Response } from "express";
import { pool } from "../../db/index.js";
import { userService } from "./users.service.js";


export const createUser = async(req:Request,res:Response)=>{
  // const body = req.body;
   try{
    const result =await userService.createUserIntoDb(req.body);
     res.status(201).json({
    success: true,
    message: "User created",
    data:result
  });
   }catch(error:any){
    res.status(500).json({
      success:false,
      message:error.message,
      error:error,
    })
   }
}
const getAllUsers=async(req:Request,res:Response)=>{
  try{
    const result = await userService.getAllUsersDb();
      
      res.status(201).json({
        success:true,
        message:"Users Retrieved  successfully",
        data:result.rows,
      })
  }catch(error:any){
    res.status(500).json({
      success:false,
      message:error.massage,
      error:error,
    })
  }
}
const getSingleUser=async(req:Request,res:Response)=>{
  try{
    const result = await userService.getSingleUserDb(req.params);
      res.status(201).json({
        sussess:true,
        message:"Data retrieved Successfully",
        data:result.rows[0]
      })

  }catch(error:any){
    res.status(500).json({
      success:false,
      message:error.message,
      error:error,
    })
  }
};
const putUser=async(req:Request,res:Response)=>{
  try{
    const result = await userService.putUsersIntoDb(req);
      res.status(201).json({
        success:true,
        message:"Update Successfully..",
        data:result.rows[0]
      })
  }catch(error:any){
    res.status(500).json({
      success:false,
      message:error.message,
      error:error,
    })
  }
}
const deleteUser=async(req:Request,res:Response)=>{
  try{
        const result = await userService.deleteUser(req);
      if(result.rowCount ===0){
        res.status(404).json({
          success:false,
          message:"User Not Found"
        });
      }else{
        res.status(200).json({
          success:true,
          message:"User Deleted Successfully"
        });
      }

  }catch(error:any){
    res.status(200).json({
      success:false,
      message:error.message,
      error:error
    })
  }
}

export const userController= {
    createUser,getAllUsers,getSingleUser,putUser,deleteUser
}