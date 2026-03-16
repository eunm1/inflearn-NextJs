import { BookData } from "@/types";

export default async function name() :Promise<BookData[]> { 
    //비동기 반환값 Promise에 generic으로 BookData를 설정정

    const url = 'https://onebite-books-server-main-opal.vercel.app/book/random'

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