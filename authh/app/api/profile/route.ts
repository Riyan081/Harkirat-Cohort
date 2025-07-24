import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";


export function GET(req:NextRequest){
   return NextResponse.json({
        message: "Profile Page"
    });
   }
