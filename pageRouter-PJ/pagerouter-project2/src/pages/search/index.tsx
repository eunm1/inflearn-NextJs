import SearchableLayout from "@/component/searchable-layout"
import { useRouter } from "next/router"
import { ReactNode, useEffect, useState } from "react"
import books from "@/mock/books.json"
import BookItem from "@/component/book-item"
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next"
import fetchBooks from "@/lib/fetch-books"
import { BookData } from "@/types"
import Head from "next/head"

//검색어가 현재 쿼리스트링으로 전달됨
//GetServerSidePropsContext 를 이용하면 현재 브라우저로 받은 요청에 대한 정보를 가지고 있다
//getStaticProps 정적방식 GetStaticPropsContext 에서는 query string 을 사용할 수 없다.
export const getServerSideProps = async (context : GetServerSidePropsContext) =>{
    
    const q = context.query.q;
    const books = await fetchBooks(q as string);
    
    return {
        props: {books},
    }
}

export default function Page({books}:InferGetServerSidePropsType<typeof getServerSideProps>){

    //getStaticProps로는 쿼리 스트링을 가져올 수 없기 때문에 useState, useEffect를 이용해야한다.
    const [booklist, setBooklist] = useState<BookData[]>([]);

    const router = useRouter();
    const { q } = router.query;

    const fetchSearchResult = async() =>{
        const data = await fetchBooks(q as string);
        setBooklist(data);
    }

    useEffect(()=>{
        if(q){
            //검색 결과를 불러오는 로직
            fetchSearchResult();
        }
    },[q])

    return (
        <div>
            <Head>
                <title>한 입 북스 - 검색 결과</title>
                <meta property="og:image" content="/thumbnail.png" />
                <meta property="og:title" content="한입 북스 - 검색 결과" />
                <meta property="og:description" content="한입 북스에 등록된 도서들을 만나보세요" />
            </Head>
            {/** books 대신 booklist를 사용해도 됨 */}
            {books.map((book)=><BookItem key={book.id} {...book} />)}
        </div>
    )
}

Page.getLayout = (page : ReactNode) =>{
  return <SearchableLayout>{page}</SearchableLayout>
}