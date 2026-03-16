import SearchableLayout from "@/component/searchable-layout";
import { ReactNode, useEffect } from "react";
import style from "./index.module.css";
import BookItem from "@/component/book-item";
import { InferGetServerSidePropsType } from "next";
import fetchBooks from "@/lib/fetch-books";
import fetchRandomBooks from "@/lib/fetch-random-books";
import fetchBookList from "@/lib/fetch-bookList";
import Head from "next/head";

//getServerSideProps : serverSide rendering로 하게 된다.
//getStaticProps : static 사이트로 생성 => production mode로 실행해야 확인가능하다
export const getStaticProps = async () =>{
  // 컴포넌트보다 먼저 실행되어서, 컴포넌트에 필요한 데이터를 불라오는 함수
  
  // const allBooks = await fetchBooks();
  // const recoBooks = await fetchRandomBooks();
  // const testBooks =  await fetchBookList("http://localhost:12345/book/random");
  
  //한번에 호출하는 방법
  const [allBooks, recoBooks, testBooks] = await Promise.all([
    fetchBooks(), fetchRandomBooks(), fetchBookList("https://onebite-books-server-main-opal.vercel.app/book/random")
  ])
  
  //getServerSideProps : server 환경에서 실행되어 winodw.location 과 같은 브라우저 함수를 이용할 수 없다
  return {
    props:{allBooks, recoBooks, testBooks}, 
    // revalidate: 3
  }
}

//InferGetServerSidePropsType : getServerSideProps, getStaticProps, 의 반환값 타입을 자동으로 추론해주는 타입
export default function Home({
  allBooks,
  recoBooks,
  testBooks
}:InferGetServerSidePropsType<typeof getStaticProps>) {

  // 사전 렌더링을 위해서 server에서 한번 실행되고
  // js bundle 형태로 브라우저에 전달될때 실행되어 두번 실행된다
  //  server에서 실행도 되기 때문에 window.locatuon과 같은 함수를 쓸수없다

  useEffect(()=>{
    console.log("마운트 되었을 때만 실행하여 "+window.location+"을 사용할 수 잇다")
  })

  // console.log(allBooks)
  // console.log(recoBooks)
  // console.log(testBooks)
  return (
    <>
      <Head>
        <title>한 입 북스</title>
        <meta property="og:image" content="/thumbnail.png" />
        <meta property="og:title" content="한입북스" />
        <meta
          property="og:description"
          content="한입 북스에 등록된 도서들을 만나보세요"
        />
      </Head>
      <div className={style.container}>
        <section>
            <h3>지금 추천하는 도서</h3>
            {recoBooks.map((book)=><BookItem key={book.id} {...book} />)}
        </section>
        <section>
            <h3>등록된 모든 도서</h3>
            {allBooks.map((book)=><BookItem key={book.id} {...book} />)}
        </section>
      </div>
    </>
  );
}

/**
 * Home.getLayout = (page : ReactNode)를 호출하고 return에 layout을 감싸서 리턴한다
 * 
 * Home 이라는 Component 인수에 getLayout을 추가하는 것
 * getLayout의 인수로 page가 들어감
 * 
 * page역할을 하는 컴포넌트에 인수를 추가하면 App 에서 쓸수 있다
 */
Home.getLayout = (page : ReactNode) =>{
  return <SearchableLayout>{page}</SearchableLayout>
}