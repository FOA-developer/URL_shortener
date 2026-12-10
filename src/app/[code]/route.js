import Link from "@/model/link";
import ConnectDB from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, {params}){
  try{
    const { code } = await params;
    await ConnectDB();
    const registeredUrl =  await Link.findOne({code : code}).select("url")
    if(!registeredUrl){
      return NextResponse.json(
        {error: "This short link dosen't exist"},
        {status: 404}
      )
    }
    return NextResponse.redirect(registeredUrl.url, 307);
  }catch(err){
    console.error(`Internal Server Error ${err}`)
    return NextResponse.json(
      {error : " Internal Server Error"},
      {status: 500}
    )
  }
}