import { NextApiRequest, NextApiResponse } from "next";



export default async function handler(
    req:NextApiRequest,
    res:NextApiResponse
) {
    try{
        await res.revalidate("/");//어떤 페이지를 revalidate 할건지 url 지정
    }catch(err){
        res.status(500).send("Revalidate Failed")
    }

    return res.json({revalidate : true})
}
