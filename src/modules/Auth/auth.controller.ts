import { Request, Response } from 'express';
import { AuthService } from './auth.service';
 import sendResponse from '../../utils/sendResponse';

const CreateUser = async(req:Request,res:Response)=>{
 try {
    const result =await AuthService.CreateUserDB(req.body)
    
    sendResponse(res,{
      statusCode:201,
      success:true,
      message:"user created successfully",
      data:result
    })
 } catch (error) {
   sendResponse(res,{
      statusCode:201,
      success:false,
      message:" something went wrong",
      data:error,
    })
 }
}
const LoginUser = async(req:Request,res:Response)=>{
 try {
    const result =await AuthService.LoginUserDB(req.body);
    
    res.cookie("token",result.token,{
      secure:false,
      httpOnly:true,
      sameSite:"strict"
    })

    sendResponse(res,{
      statusCode:201,
      success:true,
      message:"user logged in successfully",
      data:result
    })
 } catch (error) {
   sendResponse(res,{
      statusCode:201,
      success:false,
      message:" something went wrong",
      data:error,
    })
 }
}

export const AuthController = {
    CreateUser,
    LoginUser,
    };