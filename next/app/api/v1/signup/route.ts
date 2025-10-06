

// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req:NextRequest){
 
//     const data = await req.json();
//     console.log(data);

//     return NextResponse.json({
//         message:"You have been signup"
//     })

// }

 import prismaClient from "../../../lib/db"
import { NextRequest, NextResponse } from "next/server";



export async function POST(req:NextRequest){
    const data = await req.json();

    prismaClient.user.create({
        data:{
            username: data.username,
            password: data.password
        }
    })
}

export async function GET(req:NextRequest,res:NextResponse){
    const user = prismaClient.user.findFirst();
    return NextResponse.json({
 user
    })
}

