import ConnectDB from "@/lib/db";
import Counter from "@/model/counter";
import Link from "@/model/link";
import {NextResponse} from "next/server";

const convertToBase62 = (num) => {
  const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

  if (num === 0) return "0";

  let result = "";
  while (num > 0) {
    result = ALPHABET[num % 62] + result;
    num = Math.floor(num / 62);
  }
  return result;
};

const BASE_URL = process.env.BASE_URL;

export async function POST(request){
  try{
    const { url } = await request.json()
    const isValid =  URL.canParse(url);
    if(!isValid){
      return NextResponse.json(
        {error: " Use a valid URL"},
        {status : 400}
      )
    }
    const input  = new URL(url);
    if(input.protocol !== "http:" && input.protocol !== "https:"){
      return NextResponse.json(
        {error: " Use a valid URL"},
        {status : 400}
      )
    }
    await ConnectDB()
    const number = await Counter.findOneAndUpdate({name:"linkCounter"}, {$inc:{currentCount: 1}}, {upsert: true, new:true})
    const code =  convertToBase62(number.currentCount + 70)
    const shorturl = await Link.create({
      url : url,
      code : code
    })
    return NextResponse.json(
      {
        id: shorturl._id,
        code:BASE_URL+"/"+shorturl.code
      },
      {status: 201},
    )
  }catch(err){
    console.error(err)
    return NextResponse.json(
      {error : "Internal server error"},
      {status: 500}
    )
  }
}