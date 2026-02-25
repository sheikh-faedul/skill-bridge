 import { prisma } from "../../lib/prisma";
 import bcrypt from "bcryptjs";
  import jwt from "jsonwebtoken"
import config from "../../config";
 

 const secret = config.jwt_secret;
const CreateUserDB =async(payload:any)=>{
   const hashPass = await bcrypt.hash(payload.password, 8)
 const result = await prisma.user.create({
    data:{...payload,password:hashPass}
 })
 const {password,...newResult}=result
 return newResult
}
const LoginUserDB =async(payload:any)=>{
 const user = await prisma.user.findUnique({
   where:{
      email:payload.email
   }
 })  
 if(!user){
   throw new Error('User not found')
 }

const isPassMatched = await bcrypt.compare(payload.password,user.password)
if(!isPassMatched){
   throw new Error('Invalid credential')
 }
const userData = {
   id :user.id,
   name:user.name,
   email:user.email,
   role:user.role,
   status:user.status
} 
const secret = config.jwt_secret as string;
 const token = jwt.sign   (userData,secret,{expiresIn:"15d"});

 return {
   token,
   user
 }
}

export const AuthService = {
     CreateUserDB,
     LoginUserDB,
    };