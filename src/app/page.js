"use client";
import {useState} from 'react';
import axios from 'axios';

export default function Home() {
  const[url, setUrl] = useState("")
  const [Loading, setLoading] =  useState(false)
  const [shortCode, setShortCode] = useState(null)
  const [isCopied, setIsCopied] = useState(false)

  const createShortURL = async(url) => {
    try{
      const res = await axios.post("/api/create", {url : url})
      setLoading(true);
      setShortCode(res.data.code);
      setLoading(false)
    }catch(err){
      setLoading(false)
      console.log(err)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortCode);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const timer = () => {
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false)
    }, 3000)

  }

  return (
    <div className="flex justify-center items-center w-full flex-col min-h-screen">
      <div className="flex flex-col">
        <h1 className="m-auto text-4xl p-4">Short URL</h1>
        <div className="flex gap-5">
          <input
          className=" rounded-sm h-14 w-full min-w-140 border p-4"
          required="true"
          placeholder="Input your long url"
          onChange={(e) => {
            setUrl(e.target.value)
          }}
          onClick={() => {
            setShortCode(null)
          }}
          value={url}/>
          <button className={`rounded-lg ${ Loading ? 'blue-400 text-black' : 'bg-blue-600 text-white'}  text-2xl h-14 min-w-40 p-3`}
             onClick={() => {
              createShortURL(url)
             }}>
              {Loading ? "Shortening...." : "Shorten"}</button>
        </div>
        { shortCode && <div className="flex gap-5 items-center justify-center m-auto w-full p-3">
          <button className="border p-2 min-w-80 h-12 rounded-sm">{shortCode}</button>
          <button className="bg-blue-600 text-lg h-12 rounded-lg text-white w-40" onClick={() => {
            handleCopy();
            timer();}}>Copy</button>
        </div>}
        {isCopied && <p className="p-2 flex items-center justify-center w-full">Copied!!</p>}
      </div>
    </div>
  );
}
