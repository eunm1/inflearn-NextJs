import { BookData } from "@/types";

//Get 방식식
export default async function name(url:string) :Promise<BookData[]> { 
    //비동기 반환값 Promise에 generic으로 BookData를 설정정
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error();
        }

        return await response.json()
    }catch(err){
        console.error(err);
        return [];
    }
}