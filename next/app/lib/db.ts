import { PrismaClient } from "@prisma/client";



//@ts-ignore
const prisma = globalThis.prisma ?? new PrismaClient()


//@ts-ignore
if(process.env.NODE_ENV !== 'production') globalThis.prisma = prisma

export default prisma




/* 
if i wanan use mongoose 
import mongoose,{Schema,model}from "mongoose";
mongoose.connect("");

const userSchema = new Schema({
   username:String,
   password:String
});

export const UserModel = model("user",userSchema);

*/