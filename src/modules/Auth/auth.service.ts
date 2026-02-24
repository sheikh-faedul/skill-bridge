 import { prisma } from "../../lib/prisma";
 import bcrypt from "bcryptjs";


 
const CreateUserDB =async(payload:any)=>{
   const hashPass = await bcrypt.hash(payload.password, 8)
 const result = await prisma.user.create({
    data:{...payload,password:hashPass}
 })
 const {password,...newResult}=result
 return newResult
}

export const AuthService = {
     CreateUserDB
    };