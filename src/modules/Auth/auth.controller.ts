import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { success } from 'zod';

const CreateUser = async(req:Request,res:Response)=>{
 try {
    const result =await AuthService.CreateUserDB(req.body)
    res.status(201).json({
        success:true,
        message:"user created",
        data:result
    })
 } catch (error) {
    console.log(error)
 }
}

export const AuthController = {
    CreateUser
    };