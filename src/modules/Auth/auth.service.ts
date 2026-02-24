 import { prisma } from "../../lib/prisma";

 
const CreateUserDB =async(payload:any)=>{
 const result = await prisma.user.create({
    data:payload
 })
 return result
}

export const AuthService = {
     CreateUserDB
    };