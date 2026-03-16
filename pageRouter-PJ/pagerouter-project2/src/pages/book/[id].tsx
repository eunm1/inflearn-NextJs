import { useRouter } from "next/router"
import style from './[id].module.css'
import { GetServerSidePropsContext, GetStaticPropsContext, InferGetServerSidePropsType } from "next";
import fetchOneBook from "@/lib/fetch-one-book";
import { notFound } from "next/navigation";
import Head from "next/head";

//임시 데이터 활용용
const mockData = {
    "id": 1,
    "title": "한 입 크기로 잘라 먹는 리액트",
    "subTitle": "자바스크립트 기초부터 애플리케이션 배포까지",
    "description": "자바스크립트 기초부터 애플리케이션 배포까지\n처음 시작하기 딱 좋은 리액트 입문서\n\n이 책은 웹 개발에서 가장 많이 사용하는 프레임워크인 리액트 사용 방법을 소개합니다. 인프런, 유데미에서 5000여 명이 수강한 베스트 강좌를 책으로 엮었습니다. 프런트엔드 개발을 희망하는 사람들을 위해 리액트의 기본을 익히고 다양한 앱을 구현하는 데 부족함이 없도록 만들었습니다. \n\n자바스크립트 기초 지식이 부족해 리액트 공부를 망설이는 분, 프런트엔드 개발을 희망하는 취준생으로 리액트가 처음인 분, 퍼블리셔나 백엔드에서 프런트엔드로 직군 전환을 꾀하거나 업무상 리액트가 필요한 분, 뷰, 스벨트 등 다른 프레임워크를 쓰고 있는데, 실용적인 리액트를 배우고 싶은 분, 신입 개발자이지만 자바스크립트나 리액트 기초가 부족한 분에게 유용할 것입니다.",
    "author": "이정환",
    "publisher": "프로그래밍인사이트",
    "coverImgUrl": "https://shopping-phinf.pstatic.net/main_3888828/38888282618.20230913071643.jpg"
};

export const getStaticPaths = () => {
    return {
        paths: [
            {params:{id: "1"}},
            {params:{id: "2"}},
            {params:{id: "3"}},
        ],
        fallback : true //대체 값 표시 false : not found page 표시, true
    }
}

export const getStaticProps = async (context : GetStaticPropsContext) =>{
    
    const id = context.params!.id; //id가 없는 경우는 없을것이다라고 정의의
    const books = await fetchOneBook(Number(id));
    
    if(!books){ //book이 없는 경우에 notFound 페이지를 보이고 싶은 경우 처리 방법
        return {
            notFound : true,
        }
    }

    return {
        props: {books},
    }
}

export default function Page({books}:InferGetServerSidePropsType<typeof getStaticProps>){
    // const router = useRouter();
    // const { id } = router.query;

    const router = useRouter();

    if(router.isFallback){ //fallback 상태일때에는 기본적인 메타태그를 설정해주는 것이 좋다
        return (
            <>
                <Head>
                    <title>한 입 북스</title>
                    <meta property="og:image" content="/thumbnail.png" />
                    <meta property="og:title" content="한입 북스" />
                    <meta property="og:description" content="한입 북스에 등록된 도서들을 만나보세요" />
                </Head>
                <div>로딩중</div>
            </>
        );
    }
    //fallback 상태(정의되어있지 않은 페이지인 경우) **getStaticPaths에서 설정한 값
    
    if(!books) return "문제가 발생했습니다. 다시 시도하세요";

    const {
        id,
        title,
        subTitle,
        description,
        author,
        publisher,
        coverImgUrl
    } = books;

    return (
    <>
        <Head>
            <title>{title}</title>
            <meta property="og:image" content={coverImgUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
        </Head>
        <div className={style.container}>
            <div style={{backgroundImage:`url("${coverImgUrl}")`}} className={style.cover_img_container}>
                <img src={coverImgUrl} alt="" />
            </div>
            <div className={style.title}>{title}</div>
            <div className={style.subTitle}>{subTitle}</div>
            <div className={style.author}>{author} | {publisher}</div>
            <div className={style.description}>{description}</div>
        </div>
    </>
    );
}