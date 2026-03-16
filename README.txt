
한입 next 인프런 수강 25. 01.21

강의 자료
1. https://winterlood.notion.site/f1b93a3e78894147b98f10c0dbc34b8f?v=91b33efe41ce459f83cbaf1b5155b793

2. 

Next.js란

vercel에서 제작

Next.js는 React를 보다 편하게 사용할 수 있는 기능들을 제공
React만을 위한 전용 웹 FrameWork

react는 UI 개발을 위한 Library

vue는 javascript 프레임워크

프레임워크란
기능 구현의 주도권이 
프레임워크가 기능을 제공을 사용해야 한다
자유도가 낮다 => 거의 모든 기능을 제공

라이브러리란
기능 구현의 주도권이 개발자에게 있다
라우팅 기능을 개발자가 원하는 다른 라우터를 사용할 수 있다
자유도가 높다 => 기본 기능 외 제공하지 않아 필요한 기능을 직접 하나하나 개발해야한다.


-------------
Next.js에서 제공하는 랜터링
사전 랜더링
Next.js의 사전렌더링은 페이지를 미리 생성하여 사용자에게 더 빠른 초기 로딩과 검색 엔진 최적화 효과를 제공하는 핵심 기능이에요.

** CSR의 단점을 해소한 CSR 랜더링 방식으로 볼수 있나..?
브라우저의 요청에 사전에 렌더링이 완료된 html를 클라이언트에 보내는 방식
User -> (요청) -> 클라이언트 -> (요청) -> 서버 -> (js실행 렌더링) -> (랜더링 된 html) -> 클라이언트 -> (화면에 랜더링) -> User //이때까지는 인터렉티브가 적용이 안됨
이후 Server -> (Js Bumdle) -> 클라이언트 -> (처리) -> (상호작용 가능) -> User

페이지 이동시 서버에 요청할 필요없이(js bundle 때문에) 클라이언트에서 js를 실행하여 랜더링 가능

js실행 렌더링 : Js를 Html로 표현
JS Bundle : 사실상 react App으로 볼 수 있다

client Side Rendering(CSR)
react.js 앱의 기본적인 랜더링 방식
클라이언트에서 직접 화면을 랜더링하는 방식
페이지 이동이 매우 빠르고 쾌적하다는 장점
User -> (요청) -> 클라이언트 -> (요청) -> 서버 -> (index.html 빈껍데기) -> 클라이언트 -> (빈화면 렌더링) -> User
이후 Server -> (JS Bundle - 모든 js파일을 보냄) -> 클라이언트 -> (JS 실행) -> (컨텐츠 랜더링 화면생성) -> User

페이지 이동시 서버에 요청할 필요없이 클라이언트에서 js를 실행하여 랜더링 가능
때문에 초기 접속시간(FCP)이 오래 걸린다.

* FCP : 요청 시작시점으로부터 응답을 받는데 까지의 걸리는 시간 (초기 접속 속도)
* TTI : 유저가 웹과 상호작용 가능할수있게 되는 시간

=> 따라서 Next.js는 react App의 단점(FCP 속도)를 해소하고 장점(빠른 페이지 이동)을 승계하였다

----------------------
백엔드 서버 세팅
1. https://github.com/winterlood/onebite-books-server
코드 다운 받아서 vsCode로 열기

2. DB 클라이언트 Supabase 사용
db password hxraCNFFQvh40mBZ

connect project > Session pooler
postgresql://postgres.gbfqenlxhdrjuewwbmbo:[YOUR-PASSWORD]@aws-0-ap-northeast-2.pooler.supabase.com:5432/postgres

.env에 설정

3. npm i
4. supabase DB 초리화 명령어 : npx prisma db push
// start강사님이 만든 서버에 있는 기능 (next 기능이 아님)
5. https://supabase.com/dashboard/project/gbfqenlxhdrjuewwbmbo
> table editor로 이동하면 자동으로 테이블이 생성되어있는 것을 확인
6. 초기 데이터들 설정 : npm run seed
// end
7. localhost:12345/
=> main.ts >  await app.listen(12345);에서 포트 설정하는 듯...
8. npx prisma studio
=> localhost:5555
서버가 사용하는 테이블을 조회할 수 있다

----------------------

NextJs
구버전 라우터 : Page Router


신버전 라우터 : App Router (구버전 라우터 기능 개선)

----------------------

Page Router 프로젝트 환경 세팅

1. 폴더 생성
2. vsCode에서 폴더 열기
3. 해당 폴더의 터미널 열기
4. npx create-next-app@14 [프로젝트 명]
** 14가 구버전
** 15가 신버전
5. Yes / Yes / No / Yes / *NO / No
6. cd [프로젝트 명]
7. npm run dev

---------------------
localhost:3000/
src > pages > index.tsx

localhost:3000/test
src > pages > test.tsx

localhost:3000/component/test2
src > pages > component > test2.tsx

localhost:3000/book
src > pages > book > index.tsx

localhost:3000/book/[숫자] ex) localhost:3000/book/1
src > pages > book > [id].tsx

localhost:3000/book/pen
src > pages > book > pen > index.tsx

localhost:3000/book/pen/123
localhost:3000/book/pen/aaa
localhost:3000/book/pen/123/123/...
src > pages > book > pen > [...id].tsx
** catch all segment
** 모든 id 구간에 대응하는 페이지를 만들수 있다
** 많은 id를 연달아 전달하여도 페이지가 나온다

localhost:3000/book/card/
localhost:3000/book/card/123
localhost:3000/book/card/aaa
localhost:3000/book/card/123/aaa/...
src > pages > book > card > [[...id]].tsx
** Optional Page segment
** card/ 페이지를 포함한 모든 id에 대응하는 페이지를 만들 수 있다

-------------------------
Next 페이지에 공통적으로 적용되는 레이아웃, 로직 등을 설정하는 파일
Page Router는 `pages` 디렉토리 내의 파일 시스템을 기반으로 라우팅을 설정합니다. 각 파일이 고유한 경로를 나타내죠.

src > pages > _app.tsx > App componenet
React의 App 컴포넌트와 동일
** 모든 컴포넌트의 부모 컴포넌트(root componenet)
** Next에서는 모든 Page의 컴포넌트의 부모 컴포넌트다

src > pages > _document.tsx
공통 html, 모든 페이지에 적용된다
React의 index.html과 동일

next.config.mjs
reactStrictMode: false 로 설정
** true일 경우 컴포넌트를 두번 실행하게 되어 개발할때 힘듦
--------------------------------

브라우저의 개발자도구에서 리액트 플러그를 설치하면 리액트 탭으로 페이지 구조를 알 수 있다

** 콘솔이 두번 찍히는 이유
초기 html 랜더링 이후 js를 호출하여 랜더링된 데이터가 세팅되기 때문

------------------------------

http://localhost:3000/search?query=test 로 호출하면
query의 값은 useRouter를 통해 가져올 수 있다

const router = useRouter();
console.log(router);

------------------------------

404.tsx 페이지 custom

src > pages > 404.tsx 파일 생성하여 페이지 개발

-----------------------------

Navigating

기존 js나 react에서는 a 태그를 사용하였으나
next에서는 link를 이용
CSR 구현

import Link from "next/link"

<LInk href={"/"}>index</Link>

-----------------------------

프리페칭(pre-fetching) : 사전에 불러온다
* 현재 페이지에서 /a로 가는 링크가 있는 경우 미리 해당 링크 페이지를 불러와 놓는 기능
TTI 된 이후에 pre Fetching을 호출

프리페칭은 사용자가 방문할 가능성이 있는 페이지를 미리 백그라운드에서 로드하여 다음 페이지로의 전환을 훨씬 빠르게 만들어 사용자 경험을 향상시켜요.

JS Bundle 단계에서는 호출한 페이지(현재 페이지)에 필요한 Js Bundle만 전달된다.
결국 페이지 이동시에는 js Bundle을 다시 호출하게 되는데
이를 방지하는 것이 pre fetching
연결된 모든 페이지의 JS Bumdle을 불러오는 것

개발모드로 실행할때는 프리페칭이 적용이 안된다

production 모드로 실행해야한다
npm run start

** 링크 컴포넌트로 선언되어있지 않은 것은 프리패칭이 이루어 지지 않는다.
_app.tsx 에서 onClickButton 이벤트는 프리페칭이 적용되지 않는다

//아래와 같이 선언하면 라우터객체에 프리패칭을 명시적으로 작성하여 프리패칭 적용
  useEffect(()=>{
    router.prefetch('/test');
  },[]) //마운트 되었을때 한번만 실행하려면 의존성 배열을 빈배열로 준다


** Link 태그의 프리패칭 해제하는 방법
<Link href={"/search"} prefetch={false}>search</Link>

-------------------------------

Api router

pages > api > 파일명.ts
api 응답을 정의하는 코드로서 설정이 된다

localhost:3000/api/time
localhost:3000/api/hello

로 호출하면 json으로 값이 표시된다.

Next.js의 API Routes는 클라이언트 측에서 서버 측 로직을 실행하거나 데이터베이스와 통신하는 백엔드 API 엔드포인트를 쉽게 구축할 수 있게 도와줘요.

------------------------------
스타일링

import css는 
App 컴포넌트가 아닌 다른 페이지에서는 import할 수 없다
css간의 충돌을 막기 위함

css를 모듈화 하는 방법이 있다
1. test.module.css라는 파일 생성
2. import style from "./index.module.css";
3. export default function Home(){
	return <h1 className={style.h1}>인덱스</h1>
}

---------------------------------
글로벌 레이아웃
글로벌 레이아웃은 헤더, 푸터, 내비게이션 바 등 애플리케이션의 모든 페이지에서 공유되는 공통 UI 요소를 일관성 있게 유지하는 데 사용됩니다.

** 완성 데모사이트 https://onebite-books-page-woad.vercel.app/

_app.tsx에서 작업한다!


** project2에서 작업
특정 컴포넌트에서 쓸 layout 작업은 src > component를 생성한 뒤 .tsx 파일 생성
_app.tsx에서 레이아웃을 import 한다

페이지별 레이아웃 설정
특정 페이지 전역에
/**
 * [페이지 함수명].getLayout = (page : ReactNode)를 호출하고 return에 layout을 감싸서 리턴한다
 * SearchableLayout : component 폴더에 생성한 tsx 파일
 */
[페이지 함수명].getLayout = (page : ReactNode) =>{
  return <SearchableLayout>{page}</SearchableLayout>
}

** layout 파일 구조
import { ReactNode } from "react";

export default function SearchableLayout({
    children
}:{
    children : ReactNode
}){
    return (
        <div>
            {children}
        </div>
    );
}

-------------------------------------
사전 렌더링과 데이터 페칭

기존 리액트 app의 데이터 페칭은 화면이 생성된 뒤에 하였다
1. 불러온 데이터를 보관할 state 생성
2. 데이터 페칭 함수 생성 ex) await fetch(".../")
3. 컴포넌트 마운트 시전에 fetchData 호출 (api 호출) ex) useEffect(()=>{ fetchData() }, []);
4. 데이터 로딩중일때의 예외처리
** 데이터 로딩이 오래걸린다
** next에서는 로딩 단점이 해결된다

Next app의 데이터 페칭
1. (js 렌더링)전 랜더링시 이루어진다
2. build 할때 이루어질 수도 있다.

Next 사전 랜더링 방식
1. 서버사이드 랜더링(SSR)
- 가장 기본적인 사전 렌더링 방식
- 요청이 들어올 때 마다 사전 렌더링을 진행 함수
- 때문에 요청이 들어올때마다 백엔드 서버와 통신이 이루어진다 (속도가 느려질 수 있다)

** SSR은 매 요청마다 서버에서 페이지를 생성해서 보내주는 방식이에요. 항상 최신 데이터를 보여줄 수 있지만, 서버 부하가 있을 수 있어요.

//아래와 같이 export 할 경우 serverSide로 하게 된다.
export const getServerSideProps = async () =>{
  // 컴포넌트보다 먼저 실행되어서, 컴포넌트에 필요한 데이터를 불라오는 함수
  
  //한번에 호출하는 방법
  const [allBooks, recoBooks, testBooks] = await Promise.all([
    fetchBooks(), fetchRandomBooks(), fetchBookList("http://localhost:12345/book/random")
  ])
  
  //getServerSideProps : server 환경에서 실행되어 winodw.location 과 같은 브라우저 함수를 이용할 수 없다
  return {props:{allBooks, recoBooks, testBooks}}
}

//InferGetServerSidePropsType : getServerSideProps의 반환값 타입을 자동으로 추론해주는 타입
export default function Home({
  allBooks,
  recoBooks,
  testBooks
}:InferGetServerSidePropsType<typeof getServerSideProps>) { ... return <div></div> }

2. 정적 사이트 생성 (SSG)
- 방금 살펴본 사전 렌더링 방식
- 빌드 타임에 미리 페이지를 사전 렌더링 해 둠
- 빌드 타임에 백엔드 서버와 통신이 사전에 이루어진다.
- 매번 똑같은 페이지만 응답함, 최신 데이터 반영은 어렵다
- 개발환경에서 확인 불가하고 production 환경에서 테스트 가능하다

** Next.js Page Router에서 SSR 단점을 해결하고 자주 사용되는 사전 렌더링 방식은 무엇일까요?
SSG는 빌드 시 HTML을 생성하여 SSR의 요청당 서버 부하 단점을 개선해요. CDN 활용으로 더 빠른 페이지 로딩이 가능하죠.

** 정적 경로 적용
export const getStaticProps = async () =>{

  return {props:{allBooks, recoBooks, testBooks}}
}

//InferGetServerSidePropsType : getStaticProps 반환값 타입을 자동으로 추론해주는 타입
export default function Home({
  allBooks,
  recoBooks,
  testBooks
}:InferGetServerSidePropsType<typeof getStaticProps>) { ... return <div></div> }


build시 아래와 같이 정적 페이지가 실행됨

 ✓ Collecting page data
   Generating static pages (0/3)  [    ]undefined
   Generating static pages (1/3)  [=   ]undefined
   Generating static pages (2/3)  [==  ][Function (anonymous)]


** 동적 경로 적용
/book/[id] : 동적 경로를 갖는 페이지에는 getStaticPaths를 설정
빌드타임에서 경로 설정하기, 사전 렌더링 과정이 필요하다
=> getStaticPaths에 반환할 객체 * 어떠한 경로들이 존재할 수 있는지 설정해야한다.

export const getStaticPaths = () => {
    return {
        paths: [
            {params:{id: "1"}},
            {params:{id: "2"}},
            {params:{id: "3"}},
        ],
        fallback : false //대체 값 표시 false : not found page 표시, true
    }
}
** fallback 옵션
사전에 경로가 없는 요청을 할 경우 처리 방식
(1) false : 404 not found 반환
(2) blocking : 즉시 생성 Like SSR 
=> 실시간으로 요청받은 데이터를 사전랜더링 방식 적용 
=> 빌드타임 이후에 생성된 페이지들은 .next\server\pages\book 하위에 추가 된다.
=> 처음 조회에는 속도가 느릴 수 있지만 한번 조회된 후 다시 접속하면 속도가 빨라진다.
(3) true : 즉시 생성 + 페이지만 미리 반환
=> props가 없는 페이지 반환 : 데이터가 없는 페이지
=> 그 후 props 를 계산한 후 props만 따로 반환하여 데이터가 있는 페이지를 렌더링

** SSG에서 동적 경로 페이지 빌드 시 모든 경로를 알 수 없을 때 설정하는 옵션은 무엇인가요?
`fallback` 옵션은 SSG 동적 경로에서 빌드 시 생성되지 않은 페이지도 접근 시 동적으로 생성되도록 합니다. 즉, 누락된 경로를 처리하는 거죠.

export const getStaticProps = async (context : GetStaticPropsContext) =>{
    
    const id = context.params!.id; //id가 없는 경우는 없을것이다라고 정의
    const books = await fetchOneBook(Number(id));
    
    return {
        props: {books},
    }
}

export default function Page({books}:InferGetServerSidePropsType<typeof getStaticProps>){
	...
	return <div></div>
}

=> .next\server\pages\book > 하위에 static으로 정의한 페이지들이 있음을 확인 가능


3. 증분 정적 재생성 (ISR)
- 향후에 다룰 사전 렌더링 방식
- 매우 빠른 속도로 응답 가능
- 특정 주기로 최신 데이터로 업데이트 할 수 있다
Incremental Static Regeneration
단순히 SSG 방식으로 생성된 정적 페이지를 일정 시간을 주기로 다시 생성하는 기술

** 정적 생성 이점과 동적 업데이트를 결합하여 웹 서비스 성능을 높이는 사전 렌더링 방식은 무엇일까요?
ISR은 SSG의 장점에 동적 업데이트를 더해줘요. 빌드 후에도 특정 주기로 페이지를 재검증하여 최신 데이터를 반영할 수 있답니다.

export const getStaticProps = async () =>{
  
  const [allBooks, recoBooks, testBooks] = await Promise.all([
    fetchBooks(), fetchRandomBooks(), fetchBookList("http://localhost:12345/book/random")
  ])
  
  return {
    props:{allBooks, recoBooks, testBooks}, 
    revalidate: 3
  }
}

** revalidate: 3 => 3초 주기로 업데이트 하겠다
build시 나오는 로그에서 ISR이 적용된 것을 확인할 수 있다
Route (pages)                             Size     First Load JS
┌ ● / (ISR: 3 Seconds)                    1.16 kB        81.9 kB
├   └ css/c36ea8b18ba4b6cd.css            368 B
├   /_app                                 0 B            80.7 kB


** ISR을 적용하는 것이 좋다
** ISR을 적용하기 어려운 페이지
=> 시간과 관계없이 사용자의 행동에 따라 데이터가 업데이트 되는 페이지

*** ISR. 주문형 재 검증(On-Demand-ISR)
요청을 받을 때마다 ISR 페이지를 다시 생성하는 방식
getStaticProps에 revalidate 리턴값을 삭제한 후
pagerouter-project2\src\pages\api\revalidate.ts 에 handler api 생성
(1) localhost:3000/ 접속한다
(2) 새로고침해도 추천도서가 변경되지 않는다
(3) localhost:3000/api/revalidate 로 요청을 보낸다
(4) localhost:3000/ 접속한다. 추천도서가 변경된다
(5) 새로고침해도 변경된 추천도서가 다시 변경되지 않는다
---------------------------------------

브라우저 > 개발자도구 > network 에서 No throttling 옵션을 slow 4G로 변경하면
network 속도가 느린 상황을 테스트 할 수 있다.

---------------------------------------

SEO(검색엔진 최적화) 설정하기
썸네일이나 favicon으로 사용될 이미지를 project > public 폴더로 이동

favicon은 브라우저 상단 이미지를 변경해준다

import Head from "next/head";
<Head> //태그 생성 
	<title>브라우저 상단 탭 이름</title>
	<meta property="org:image" content="/thumbnail.png" /> //오픈 그래프 썸네일 이미지 설정
	<meta property="org:title" content="한입 북스" /> //오픈 그래프 타이틀
	<meta property="org:description" content="한입 북스에 등록된 도서들을 만나보세요" /> //오픈 그래프 설명
</Head>

** fallback 상태일때, SEO 태그가 반영이 안될 수 도 있다
=> router.isFallback 인 경우에 따로 SEO 태그를 추가해줘야한다.

--------------------------------------------------------
.eslintrc.json 에 룰을 추가할 수 있다
{
  "extends": ["next/core-web-vitals", "next/typescript"],
  "rules": {
        "@typescript-eslint/no-unused-vars": "off"
    }
}


---------------------------------------------------

vercel에 배포하기

(1) vercel에 가입하기
(2) >npm install -g vercel : vercel에 간단하게 배포할 수 있는 파일 설치하기
(3) >vercel login
(4) >vercel
Vercel CLI 39.3.0
? Set up and deploy “~\Desktop\개인\nextJS\pageRouter-PJ\pagerouter-project2”? yes
? Which scope should contain your project? KimEunmi's projects
? Link to existing project? no
? What’s your project’s name? onebite-books-page
? In which directory is your code located? ./
Local settings detected in vercel.json:
Auto-detected Project Settings (Next.js):
- Build Command: next build
- Development Command: next dev --port $PORT
- Install Command: `yarn install`, `pnpm install`, `npm install`, or `bun install`
- Output Directory: Next.js default
? Want to modify these settings? no
🔗  Linked to kimeunmis-projects/onebite-books-page (created .vercel and added it to .gitignore)
🔍  Inspect: https://vercel.com/kimeunmis-projects/onebite-books-page/FzLw2LeTzXrSkpRGpuuHd7nQf2KG [4s]
✅  Production: https://onebite-books-page-5ogjtgc4c-kimeunmis-projects.vercel.app [4s]

*** backend 서버도 배포하기
(1) >vercel
Vercel CLI 39.3.0
? Set up and deploy “~\Desktop\개인\nextJS\onebite-books-server-main”? yes
? Which scope should contain your project? KimEunmi's projects
? Link to existing project? no
? What’s your project’s name? onebite-books-server-main
? In which directory is your code located? ./
🔗  Linked to kimeunmis-projects/onebite-books-server-main (created .vercel and added it to .gitignore)
🔍  Inspect: https://vercel.com/kimeunmis-projects/onebite-books-server-main/4XDCCaYUrjwJYZxdUnHVSucxjam3 [3s]
✅  Production: https://onebite-books-server-main-70lxa9wz4-kimeunmis-projects.vercel.app [3s]


*** 프론트 수정 후 재 배포
(1) vercel --prod
(2) build 로그는 vercel > 프로젝트의 Deployment를 통해 확인할 수 잇다

*** page router 단점
(1) 페이지별 레이아웃 설정이 번거롭다
(2) 데이터 페칭이 페이지 컴포넌트에 집중된다. 하위 컴포넌트에 데이터 전달이 번거롭고 복잡해진다
(3) 불필요한 컴포넌트들(하이드레이션이 필요없는 컴포넌트)도 js bundle에 포함된다. => tti 시간이 오래 걸리게 된다
=> 하이드레이션 : 인터렉션, 상호작용이 가능한 화면

---------------------------------------------------

App Router

* 변경되거나 추가되는 사항
- React 18 신규기능 추가
- 데이터 페칭 방식 변경
- 레이아웃 설정 방식 변경
- 페이지 라우팅 설정 방식 변경

*변경되지 않는 사항
- 네비게이팅
- 프리페칭
- 사전랜더링

Next.js App Router는 데이터 페칭 시 리퀴스트 메모이제이션과 자체 데이터 캐싱을 활용해 불필요한 요청을 줄이고 
성능을 높입니다. 이는 서버 컴포넌트 환경에서 특히 중요하답니다.

------------------------------------------------------

환경 세팅

(1) npx create-next-app@latest [프로젝트 명]
√ Would you like to use TypeScript? ... No / Yes
√ Would you like to use ESLint? ... No / Yes
√ Would you like to use Tailwind CSS? ... No / Yes
√ Would you like your code inside a `src/` directory? ... No / Yes
√ Would you like to use App Router? (recommended) ... No / Yes
√ Would you like to use Turbopack for `next dev`? ... No / Yes
√ Would you like to customize the import alias (`@/*` by default)? ... No / Yes

(2) cd [프로젝트 명]
(3) npm run dev

----------------------------------------------------

page.tsx 파일만 페이지 역할을 한다

localhost:3000/
src > app > page.tsx

localhost:3000/test
src > pages > test > page.tsx

localhost:3000/book
src > pages > book > page.tsx

localhost:3000/book/[숫자] ex) localhost:3000/book/1
src > pages > book > [id] > page.tsx

localhost:3000/book/pen
src > pages > book > pen > page.tsx

localhost:3000/book/pen/123
localhost:3000/book/pen/aaa
localhost:3000/book/pen/123/123/...
src > pages > book > pen > [...id] > page.tsx
** catch all segment
** 모든 id 구간에 대응하는 페이지를 만들수 있다
** 많은 id를 연달아 전달하여도 페이지가 나온다

localhost:3000/book/card/
localhost:3000/book/card/123
localhost:3000/book/card/aaa
localhost:3000/book/card/123/aaa/...
src > pages > book > card > [[...id]] > page.tsx
** Optional Page segment
** card/ 페이지를 포함한 모든 id에 대응하는 페이지를 만들 수 있다

--------------------------------------------------------

쿼리스트링이나 url 파라미터 같은 경로상에서의 정보들은
page.tsx에 props로 전달된다.

export default function Page(props: any){
    console.log(props);
    return <div>Search Page</div>
}

//위 props 구조
props = {
	params : {},
	searchParams : {}
}

=> 

//server 컴포넌트인 경우에는 서버측에서 사전 렌더링을 위해서만 한번 실행되기 때문에
//비동기적으로 동작해서 async 를 붙일 수 있다

(1) 쿼리 스트링 가져오기
export default async function Page({
    searchParams,
}:{ searchParams: Promise<{q : string}>}){
    const {q} = await searchParams;
    return <div>Search Page : {q}</div>
}

(1)-1
export default async function Page({
    searchParams,
}:{ searchParams: {q? : string} }){
    return <div>Search Page : {searchParams.q}</div>
}

(2) url id 파라미터 가져오기
export default async function Page({
    params,
}:{params : Promise<{id : string}>}){
    const { id } = await params
    return <div>book/{id} page 입니다</div>
}

--------------------------------------------

//프로젝트 생성시 자동 생성됨
app > page.tsx : index 페이지
app > layout.tsx : root layout

app > search > page.tsx
app > search > layout.tsx 
=> /search로 시작하는 모든 페이지의 레이아웃으로서 사용
layout 구조 안에 page가 올라가는 구조

app > search > setting > page.tsx 에도 상위폴더(search)에서 생성한 layout에 영향을 받는다
app > search > setting > layout.tsx 
=> 상위폴더 search폴더 layout 안에 setting 폴더 layout이 중첩이 되고 그 안에 page가 올라가는 구조

** layout파일 안에 page 컴포넌트 배치를 명시해야한다
root Layout에는 children이라는 props로 받아온다

*** index와 search 페이지에만 적용하는 layout 만들기 => 특정 페이지에만 적용
(1) app > (with-searchbar) : "라우트 그룹" 폴더 생성 => 경로상에는 아무런 영향을 주지 않는 소괄호로 작성된 폴더
(2) app > page.tsx, page.module.css 를 (with-searchbar)로 이동 시킨다
(3) app > search > page.tsx, layout.tsx를 (with-searchbar)로 이동 시킨다

=> 결과
app > (with-searchbar) > page.tsx, page.module.css
app > (with-searchbar) > search > page.tsx, layout.tsx

app > (with-searchbar) > search > layout.tsx 를 
app > (with-searchbar) > layout.tsx 로 이동시키면 해당 layout이 index 페이지와 search page에 모두 적용된다

----------------------------------------------------------

React Server Component
서버측에서만 실행되는 컴포넌트(브라우저에서 실행 x)

상호작용이 필요없는 컴포넌트를 서버 컴포넌트로 분류
상호작용이 필요한 컴포넌트(클라이언트 컴포넌트)만 js Bundle에 포함되어 브라우저에 전달된다

서버 컴포넌트 : 서버측에서 사전 렌더링을 진행할 때, 딱 한번만 실행 됨
클라이언트 컴포넌트 : 사전 렌더링 진행할때 한번, 하이드레이션(상호작용) 진행할 때 한번 - 총 2번 실행 

** App router에서는 기본적으로 모든 컴포넌트가 서버 컴포넌트로 설정되어있다.
=> console.log를 추가해도 브라우저에서 확인할 수 없으나, 터미널 로그에서는 확인 가능하다
=> 브라우저에서만 실행할수있는 hook(useEffect)는 사용할 수 없어 오직 클라이언트 컴포넌트에서만 사용할 수 있다.

React 서버 컴포넌트는 서버에서 렌더링되고 데이터를 가져와 클라이언트로 보내므로, 
App Router 개발의 핵심 기반이 돼요. 클라이언트 번들 크기를 줄이고 초기 로딩 성능을 개선할 수 있어요.

** 클라우드 컴포넌트 설정하는 방법
page.tsx 상단에 "use Client" 문장을 작성한다.
=> console.log 나 수정 작업, Hook이 즉시 브라우저에 반영된다

Link는 html 고유 기능이어서 클라이언트 컴포넌트에 해당이 되지 않는다.
Java 기능이 들어가야 클라이언트 컴포넌트 이다

Search 부분이 클라리언트 부분이다. "검색어 입력, 검색 기능"


**** 주의 사항 ****
1. 서버 컴포넌트에는 브라우저에서 실행될 코드가 포함되면 안된다.
ex) 브라우저 실행 코드
(1) useState, useEffect 같은 react Hook
(2) onClick, onChange
(3) 브러우저에서 실행되는 기능을 담고 있는 라이브러리를 서버 컴포넌트에서 호출(import) 불가하다
(4) Window / Document 객체: window.localStorage나 document.cookie 같은 브라우저 전용 전역 객체에 직접 접근할 수 없습니다.

2. 클라이언트 컴포넌트는 클라이언트에서만 실행되지 않는다.
사전 렌더링을 위해 서버에서 1번 실행
하이드레이션을 위해 브라우저에서 1번 실행
=> 서버와 클라이언트에서 모두 실행됨

3. 클라이언트 컴포넌트에서 서버 컴포넌트를 import 할 수 없다.
"use client"
import ServerComponent from "./server-component.tsx"; => 오류 발생

export default function ClientComponent(){
	return <ServerComponenet />
}

=> 사전 렌더링 시에는 오류가 나지 않으나, 하이드레이션 작업에서는 서버 클라이언트가 js Bundle에 없어서 오류가 발생한다
=> 하지만 Next 는 자동으로 서버 컴포넌트를 클라이언트 컴포넌트로 전환하여 오류를 발생시키지 않게 한다.
=> 그렇게 되면 클라이언트 컴포넌트가 늘어나서 좋은 방법이 아니다
=> 꼭 서버 컴포넌트를 클라이언트 컴포넌트에서 사용해야한다면 children으로 컴포넌트를 props로 받아서 사용하는 걸로 대체하는 것이 좋다

"use client"
import { ReactNode } from "react"; => 오류 발생

export default function ClientComponent({ children } : { children: ReactNode }){
	return <div>{children}</div>
}

clientComponent를 호출하는 페이지에서
import ClientComponent from "./client-component"

export default function Page(){
return <div>
		<ClientComponent>
			<ServerComponenet/>
		</ClientComponent>
	</div>


(4) 서버 컴포넌트에서 클라이언트 컴포넌트에게 직렬화 되지 않는 Props는 전달 불가하다
직렬화 : 객체, 배열, 클래스 등의 복잡한 구조의 데이터를 네트워크 상으로 전송하기 위해 아주 단순한 형태(문자열, Byte)로 변환하는 것
서버 컴포넌트가 props로 function을 client 컴포넌트에게 전달할 수 없다

사전 렌더링시 RSC Payload 작업을 실행
*** RSC Payload
- React Server Component의 순수한 데이터(결과물)
- React Server Component를 직렬화한 결과
- 서버 컴포넌트의 모든 데이터가 포함된다
(1) 서버 컴포넌트의 렌더링 결과
(2) 연결된 클라이언트 컴포넌트의 위치
(3) 클라이언트 컴포넌트에게 전달하는 Props 값


---------------------------------------------------

co location

app 폴더 밑에 page.tsx나 layout.tsx 파일이 아닌 
컴포넌트를 위한 파일을 만들었을 때, Next가 해당 파일을 JS나 TS로 간주
페이지마다 필요한 컴포넌트들을 페이지 파일과 같은 폴더에 모아둘 수 있다는 장점이 있다


----------------------------------------------------

Navigating (페이지 이동)

** JS bundle을 브라우저에 가져올때, RSC payload 정보도 함께 가져간다 (서버 클라이언트 기능 추가로 인해)

** import { useRouter } from "next/navigation"; 로 라우터 객체를 불러와야 한다

** 서버 컴포넌트에서 클라이언트 컴포넌트를 호출하면 우선 RSC 번들을 먼저 프리페칭하고
페이지 이동이 되면 그때 js를 패칭한다.

○  (Static)   prerendered as static content : RSC, JS 번들 실행
ƒ  (Dynamic)  server-rendered on demand : RSC 실행, 페이지 이동시 JS 번들 실행

개발자 도구에서
page.js는 js bundle이다
[경로]?_rsc 는 RSC 파일

-----------------------------------------------------

데이터 페칭

App Router에서는 getStaticProps, getServerSideProps 를 사용해서 api를 호출하지 않아도 된다
fetch를 통해 바로 불러올 수 있다

(1) 페이지 컴포넌트에서 직접 작업해서 호출할 수 있다
export default async function Home() {

  const response = await fetch("http://localhost:12345/book");
  const allBooks = await response.json();
  console.log(allBooks);
	
  return <div></div>
 }
 
(2) 함수 사용해서 컴포넌트화 하여 호출하고 화면을 그릴수 있다.
async function AllBooks() {
  const response = await fetch("http://localhost:12345/book");
  const allBooks : BookData[] = await response.json();
  console.log(allBooks);

  return (
    <div>
      {allBooks.map((book) => (
          <BookItem key={book.id} {...book} />
        ))} 
    </div>
  )
}

export default async function Home() {
  return (
    <div className={style.container}>
      <section>
        <h3>지금 추천하는 도서</h3>
        {books.map((book) => (
          <BookItem key={book.id} {...book} />
        ))}
      </section>
      <section>
        <h3>등록된 모든 도서</h3>
        <AllBooks/>
      </section>
    </div>
  );
}


.env 에 server 주소를 지정해서 관리하면 좋다
NEXT_PUBLIC_API_SERVER_URL=http://localhost:12345

** NEXT_PUBLIC_라는 접두사를 생략하면 NEXT가 자동으로 server 컴포넌트에서만 접근가능하게 한다
** client 컴포넌트에서도 사용해야 한다면 NEXT_PUBLIC_이라는 접두사를 붙이고 환경변수를 정의해야한다.

-------------------------------------------------------

데이터 캐시

fetch 메서드를 활용해 불러온 데이터를 Next 서버에서 보관하는 기능
영구적을 데이터를 보관하거나, 특정시간을 주기로 갱신 시키는 것도 가능
=> 불 필요한 데이터 요청 수를 줄여서 성능 향상

const response = await fetch(`~/api`, { cache : ["force-cache", "no-store"], next : [ {revalidate : 10}, {tags: ['a']}]})

fetch 옵션을 통해 cach나 next 기능을 사용할 수 있다
- cache : "no-store" : 데이터 페칭의 결과를 저장하지 않는 옵션, 캐싱을 하지 않는 것 (기본값)
백엔드 서버에 데이터 요청이 계속 이루어 질 것
- cache : "force-cache" : 요청의 결과를 무조건 캐싱함, 한번 호출된 이후 호출 x
처음 호출 : GET http://localhost:12345/book 200 in 351ms (cache skip)
다시 호출 : GET http://localhost:12345/book 200 in 24ms (cache hit)
- next : {revalidate: 3} : 특정 시간 주기로 캐시를 업데이트 함, pageRouter의 ISR 방식과 유사
3초 이전 첫 데이터 요청시 캐시 저장, 다시 요청 시 캐시 데이터 반환 
3초 이후 첫 데이터 요청시 상한 데이터(캐시) 반환후 최신 데이터를 캐시에 세팅, 다시 요청시 최신 데이터 반환
- next : {tag:['a']} : On-Demand Revalidate, 요청이 들어왔을 때 데이터를 최신화함
=> 특정 태그값을 같는 fetch를 명시한다.

** 데이터 캐시 파일 저장 위치
[프로젝트] > .next > cache > fetch-cache

** next.config.ts
logging:{
    fetches:{
      fullUrl: true, //이 프로젝트에 발생하는 모든 로그를 터미널에 알려준다
    }
  }
 
------------------------------------------------------------

Request memoization

프리페칭 작업에서 미리 js bundle 작업을 하는 경우와 같이
페이지나 레이아웃에서 동일한 api를 호출하는 경우 중복 호출되는 요청들을 하나의 요청으로 합쳐주는 기능을 자동으로 제공
하나의 페이지를 렌더링하는 동안에 중복된 api 요청을 캐싱하기 위해 존재 => 렌더링이 종료되면 모든 캐시가 소멸

작동 범위: 이 기능은 단일 렌더링 패스(Single Render Pass) 동안만 유효합니다. 즉, 한 번의 페이지 요청 처리가 끝나면 메모리에서 사라집니다.
GET 요청 한정: 기본적으로 fetch API의 GET 메서드에만 적용됩니다.
React의 기능: 이 기능은 Next.js만의 기능이라기보다, React가 fetch를 확장하여 구현한 기능입니다.
		
브라우저 -> next 서버 [ 사전 렌더링 -> 리퀘스트 메모이제이션 -> 데이터 캐시 ] -> 벡엔드 서버
	요청 -> 			 fetch(`~api`) -> miss -> skip(no-store인 경우)-> 데이터 생성
									  set <-------------------------
					 fetch(`~api`) -> hit 
								   <- 데이터	
					 fetch(`~api`) -> hit 
								   <- 데이터
	요청 -> 			 fetch(`~api`) -> miss -> skip(no-store인 경우)-> 데이터 생성
									   set <--------------------------

***									   
page 라우터에서는 서버측에서는 실행되는 함수 getStaticProps, getServerSideProps를 이용해서 페이지에 props로 전달하였지만
server 컴포넌트가 도입된 app라우터에서는 데이터를 직접 가져오는 방식으로 변경되었기 때문에 리퀘스트 메모이제이션 기능이 필요하게 되었다

-------------------------------------------

풀 라우트 캐시 (Full Route Cache)
== page router에서의 SSG와 기능이 유사하다

빌드타임에 정적으로 페이지의 데이터를 캐싱하여 브라우저에서 접속 요청이 왔을때 풀라우트 캐시에 html을 반환
revalidate 설정이 가능하다

서버 컴포넌트가 Dynamic Page로 설정되는 기준
특정 페이지가 접속 요청을 받을 때 마다, 매번 변화가 생기거나 데이터가 달라질 경우 자동으로 Dynamic page로 설정된다
1. 캐시되지 않는 Data Fetching을 사용할 경우
2. 동적 함수(쿠키, 헤더, 쿼리스트링)을 사용하는 컴포넌트가 있을 때

static page로 설정되는 기준
Dynamic page가 아니면 모두 static page로 설정된다 (default)

- 동적함수를 사용하지 않고 데이터 캐시만 사용하는 경우 static page로 정의된다.
=> 빌드타임에서 미리 html이 작성되어 브라우저가 요청했을 때, 서버까지 가지 않는다
=> 리퀘스트 메모이제이션이나 데이터 캐시를 사용할 수 있다
=> revalidation을 설정하면 static page의 데이터 캐시나 풀라우트 캐시가 최신화 할 수 있다.

- 동적함수를 사용하거나 데이터 캐시를 사용하지 않는 경우에는 Dynamic page로 정의된다
=> 빌드타임에서 정의되지 않아 브라우저가 요청했을 때, 매번 데이터를 호출한다
=> 리퀘스트 메모이제이션이나 데이터 캐시를 사용하여 성능을 개선 할 수 있다.


--------------------------------------------------------
import { useSearchParams } from "next/navigation";

const searchParams = useSearchParams();

*** useSearchParams라는 훅을 사용하는 경우, 빌드타임에서는 useSearchParams데이터가 없기 때문에 오류가 발생한다.
=> 오직 클라이언트측에서만 랜더링되게 해야한다
=> useSearchParams라는가 포함된 컴포넌트를 불러오는 컴포넌트에서 Suspense로 감싸면, 사전 렌더링에서는 제외되고 클라이언트에서만 렌더링 되게 한다
<Suspense fallback={<div>Loading...</div>}>
	<Searchbar />
</Suspense>

*** Suspense : 미완성이라는 의미로 적용된다. => Suspense로 감싼 컴포넌트의 비동기 작업이 완료될때까지 미완성 상태가 된다.

---------------------------------------------------------

아래 파일이 생성되면 index의 정적 페이지가 생긴것을 알 수 있다
C:\Users\samsung\Desktop\개인\nextJS\pageRouter-PJ\approuter-project2\.next\server\app\index.html

** params와 동적 경로를 갖는 페이지를 static 페이지로 적용하려면

//아래 함수를 export하면 페이지를 빌드타임에 미리 생성해놓을 수 있다.
export function generateStaticParams(){
  return [{id : "1"},{id : "2"},{id : "3"},]
}
=> 무조건 페이지가 정적으로 생성되기 때문에 조심해야한다.
=> 미리 생성하지 않은 동적 경로 페이지를 호출하면 Dynamic 하게 페이지를 생성하고 풀 라우트 캐시에 저장하여 다시 요청시 캐시를 이용한다.

*** generateStaticParams애서 설정하지 않은 페이지에 대해서 모두 not found로 적용하는 방법
export const dynamicParams = false;

--------------------------------------------------------

라우트 세그먼트 옵션

export const dynamic = '';
// 특정 페이지의 유형을 강제로 static, dynamic 페이지로 설정
/**
 * 1. auto : 기본값, 아무것도 강제하지 않음
 * 2. force-dynamic : 페이지를 강제로 dynamic 페이지로 설정
 * 3. force-static : 페이지를 강제로 static 페이지로 설정
 * => 강제로 static으로 설정하면서 동적으로 값을 받는 부분은 undefined로 설정된다
 * => fetch 에서 cache는 무조건 캐싱되도록 설정이 된다
 * 4. error : 페이지를 강제로 static 페이지 설정 ( 설정하면 안되는 이유가 있는 페이지라면 빌드오류 발생 )
 */
 
 
 -----------------------------------------------------
 
클라이언트 라우터 캐시
 
브라우저에 저장되는 캐시페이지 이동을 효율적으로 진행하기 위해 페이지의 일부 데이터를 보관 (자동으로 적용됨)
 
접속한 페이지의 레이아웃만 따로 저장해 둠으로써 동일한 레이아웃을 사용하는 다른 페이지에서 클라이언트 라우터 캐시를 통해 레이아웃 정보만 받고
페이지 정보는 따로 요청해서 필요한 내용만 서버로부터 받아온다

새로고침하거나 새로 접속하는 경우에는 캐시가 휘발됨
 
***
static 페이지는 풀라우트 캐시를 이용하고
dynamic 페이지는 리퀘스트 메모리나 캐시를 이용한다

----------------------------------------------------

스트리밍

큰 용량의 데이터를 여러개의 조각으로 나눠 연속적으로 보내는 것
스트리밍을 이용하면 빠르게 보여줄수 있고 아직 받지 못한 페이지 정보는 로딩바로 대체할 수 있다.

next의 스크리밍은 dynamic 페이지에서 자주 사용된다

한 페이지에서 많은 요청이 있는 경우에 오래 걸리지 않는 컴포넌트를 빠르게 렌더링하여 사용자 경험을 좋게 함

** 페이지 스트리밍 적용
로딩이 적용되었으면 하는 page의 같은 폴더안에 loading이라는 tsx 파일을 생성한다
app > (with-searchbar) > search > page.tsx
app > (with-searchbar) > search > loading.tsx
app > (with-searchbar) > search > setting > page.tsx  하위 폴더 (비동기)페이지에도 loading.tsx가 적용됨

* loading.tsx 컴포넌트는 async를 적용한 비동기 컴포넌트에만 스트리밍을 적용한다
* page.tsx에서 쿼리스트링만 바뀌는 경우에는 loading.tsx가 적용되지 않는다.

- 테스트를 위해 delay를 적용하는 방법
export async function delay(ms:number) {
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve("")
        }, ms);
    })
    
}

await delay(1500);

** 컴포넌트 스트리밍 적용
비동기가 발생하는 페이지에서 해당 화면을 새로운 컴포넌트로 생성하여 Suspense로 감싸서 컴포넌트 스트리밍을 적용한다
async function SearchReult({q}:{ q : string}) {
  const response = await fetch();
  ...
  const books : BookData[] = await response.json();

  return (
    <div>
      {books}
    </div>
  );
}
export default function Page({ => 비동기 컴포넌트 X
  searchParams,
}: {
  searchParams: {
    q?: string;
  };
}) {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}> => 컴포넌트 스트리밍 대체 화면
        <SearchReult q={searchParams.q || ''} />
      </Suspense>
    </>
  )
}

* Suspense : 미완성이라는 의미로 적용된다. => Suspense로 감싼 컴포넌트의 비동기 작업이 완료될때까지 미완성 상태가 된다.

*** 쿼리스트링이 변경 될때마다는 스트리밍이 적용안됨, 적용하는 방법
export default function Page({
  searchParams,
}: {
  searchParams: {
    q?: string;
  };
}) {
  return (
    <>
      <Suspense key={searchParams.q || ""} fallback={<div>Loading...</div>}>
        <SearchReult q={searchParams.q || ''} />
      </Suspense>
    </>
  )
}

----------------------------------------------------------

스켈레톤 UI
로딩되기 전에 박스 형태의 실루엣만 보이는 것

Suspense fallback에 컴포넌트를 추가하는 것

--------------------------------------------------------

error handling

fetch() 오류 발생시 핸들링 방법
(1) cache를 사용한다
(2) fetch를 try catch로 감싼다
(3) next 기능 - error를 핸들링할 페이지의 폴더에 error.tsx 파일을 만든다 (해당 error.tsx 파일은 하위 페이지에도 적용된다)

app 하위에
global-error.tsx 를 만들면 layout.tsx 에서 오류가 발생하면 대체해준다


----------------------------------------------------------

서버 액션
서버 액션 함수를 작성하고 호출하면 자동으로 함수가 동작하는 api가 만들어진다

function ReviewEditor(){
  
  async function  createReviewAction(formData:FormData) {
    "use server";	=> use server를 작성함으로써 next 서버에서 동작함을 의미한다
    console.log(formData);
  }
  
  return <section>
    <form action="createReviewAction">
      <input type="text" name="content" placeholder="리뷰 내용" />
      <input type="text" name="author" placeholder="작성자" />
      <button type="submit">작성하기</button> => 버튼을 클릭하면 개발자도구에서 api가 확인가능하다
    </form>
  </section>
}

*** server api에서 데이터 보는 법
(1) npx prisma studio

--------------------------------------------------------------

페이지 재검증 요청 메서드

revalidatePath(url) : 지정된 경로 페이지에 있는 모든 js를 다시 렌더링. 캐시, 풀라우트 캐시 정보를 삭제한다. 삭제될뿐 재 생성하지 않는다.
새로고침하면 dynamic page 처럼 다시 요청해서 업데이트하여 풀라우트 캐시에 데이터가 업데이트 된다.

revalidatePath(url, [option])

1. 특정 주소에 해당하는 페이지만 재검증
revalidatePath(url)

2. 특정 경로의 모든 동적 페이지를 재검증
revalidatePath(파일 경로, 'page')

3. 특정 레이아웃을 갖는 모든 페이지를 재검증
revalidatePath(파일 경로, 'layout');

//4. 모든 데이터를 재검증
revalidatePath("/", "layout");

//5. 태그 기준, 데이터 캐시 재검증
revalidateTag('tag');
=> fetch 함수에 옵션으로  tag 옵션, 
ex) const response = await fetch(`~/api`, { next : {tags: [`review-${bookId}`]}}
revalidateTag(`review-${bookId}`); 와 같이 특정 태그를 갖는 fetch에 대해서만 재 검증 가능하다

---------------------------------------------------------

클라이언트 컴포넌트에서의 서버액션
클라이언트 컴포넌트에서 서버 액션을 호출한다

useActionState 함수 이용, 서버 액션을 실행할때 상태 정보를 알수 있다.
useActionState로 감싼 formAction에서 return 값으로

return {
	status : true, //혹은 fasle , 상태 정보 반환
	error : ""
}

=> 로딩상태를 설정 : useActionState의 반환값으로 isPending을 이용한다
isPending : true => 서버 액션이 진행중이다
** 중복으로 action이 동작하는 것을 방지

=> 에러 핸들링 : formAction에서 반환된 state값이 변경될때 작업을 설정한다
useEffect(()=>{
	if(state && !state.status) alert(state.error)
},[state]);

--------------------------------------------------------

페럴렐 라우트 Parallel route : 병렬 라우트

하나의 페이지 안에 사이드바 페이지(page.tsx 컴포넌트)와 feed 페이지를 함께 랜더링 시켜주는 패턴

@sidebar 폴더 생성 
=> @가 붙은 폴더는 solt : 병렬로 렌더링 될 페이지 컴포넌트를 보관하는 폴더
=> URL 경로에는 아무런 영향을 미치지 않음 (url로 접속 불가)
=> 갯수 제한이 없다

app > parallel > page.tsx
app > parallel > layout.tsx  =>  props로 sidebar를 ReactNode 타입으로 받으면 렌더딩 된다.
app > parallel > @sidebar > page.tsx

layout.tsx에 page.tsx와 @sidebar > page.tsx가 함께 병렬로 렌더링 할수있게 된다

app > parallel > @feed > page.tsx
app > parallel > @feed > setting > page.tsx =>/parallel/setting 경로를 갖는다

localhost:3000/parallel/
localhost:3000/parallel/setting
=> layout이 @feed 부분이 setting > page.tsx 로 변경된다

*** localhost:3000/parallel/setting에서 새로고침하거나 직접 접속하게 되면
이전 페이지 정보
app > parallel > page.tsx
app > parallel > @sidebar > page.tsx
app > parallel > @feed > page.tsx

위 페이지 정보가 없어서 404 에러가 난다

=> 방지책
app > parallel > default.tsx
app > parallel > @sidebar > default.tsx
app > parallel > @feed > default.tsx

default.tsx 페이지를 만들어서 직접 접속할때 대체하여 not found 오류를 방지한다

---------------------------------------------------------------

Intercepting route 인터셉팅 라우트
사용자가 동일한 경로에 접속하게 되더라도 특정조건을 만족하게 되는 경우 다른 페이지를 렌더링하는 기술

* 특정조건은 next에서 지정되어있다 : 초기접속 여부 확인

Link or Router push 접속 : 초기접속 false
새로고침 or 직접 주소 접속 : 초기 접속 true

(.)[인터셉터할 경로] 로 폴더를 생성한다

(.) : 동일한 경로에 인터셉터랑 파일이 있다
(..) : 한단계 상위경로 폴더에 인터셉터할 파일이 있다
(..)(..) : 두단계 상위경로 폴더에 인터셉터할 파일이 있다
(...) : app 폴더에 인터셉터할 파일이 있다

** parallel & Intercepting 을 동시에 사용하여 이전 페이지위에 모달을 띄울수 있다

---------------------------------------------------------------

이미지 최적화
import Image from 'next/image';

<Image ... />

- webp, AVIF등의 차세대 형식으로 변환됨
- 디바이스 사이즈에 맞는 이미지 불러오기
- 레이지 로딩 적용하기
- 블러 이미지 활용하기
- etc..

** next.config.mjs에
imgaes:{
    domains: ["shopping-phinf.pstatic.net"],
  }
  를 추가해야 다른 (shopping-phinf.pstatic.net) 도메인의 이미지를 가져올 수 있다. 안전하다고 판단시킴
  
  
-----------------------------------------------------------------

검색엔진 최적화(SEO) 종류

1. Sitemap 설정하기

2. RSS 발행하기

3. 시멘틱 태그 설정하기

4. 메타 데이터 설정하기

....

메타 데이터 설정하기만 진행!
favicon 이나 .png를 public 폴더 하위에 작성

page.tsx에 하기 컴포넌트를 작성하면 반영된다

1. 정적인 metaData 설정
export const metadata : Metadata = {
  title : "한입 북스",
  description : "한입 북스에 등록된 도서를 만나보세요",
  openGraph:{
    title: "한입 북스",
    description: "한입 북스에 등록된 도서를 만나보세요",
    images: ['/thumbnail.png']
  }
}

2. 동적인 metaData 설정
//현재 페이지 메타 데이터를 동적으로 생성하는 역할
export async function generateMetadata({
  searchParams
}:{
  searchParams:Promise<{q?: string}>
}): Promise<Metadata>{
  const { q } = await searchParams;
  return{
    title : `${q} : 한입 북스 검색`,
    description : `${q}의 검색 결과입니다`,
    openGraph:{
      title : `${q} : 한입 북스 검색`,
      description : `${q}의 검색 결과입니다`,
      images: ['/thumbnail.png']
    }
  }
}