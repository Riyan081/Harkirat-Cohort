import { NextResponse } from "next/server"


export function GET(){

    return NextResponse.json({
       user:"harkirat hjhj",
       email:"harkirat@gmail.com"
    })
}

export function PUT(){
    return NextResponse.json({
        user:"riyan",
        email:"hello@gmail.com"

    })
}


export function POST(){
    return NextResponse.json({
        user:"khamisama",
        email:"khami@gmail.com"
    })
}