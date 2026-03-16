import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function App({ Component, pageProps }: AppProps) {
  /**
   * Conponent : 현재 페이지 역할을 할 컴포넌트
   * pageProps : 페이지에 전달될 모든 Props
   */


  /**
   * client side rendering
   */
  const router = useRouter();
  const onClickButton = () =>{
    router.push("/test");
    //router.replace
    //router.back
  }

  //아래와 같이 선언하면 라우터객체에 프리패칭을 명시적으로 작성하여 프리패칭 적용
  useEffect(()=>{
    router.prefetch('/test');
  },[]) //마운트 되었을때 한번만 실행하려면 의존성 배열을 빈배열로 준다

  return ( 
    <>
      <header>
        <Link href={"/"}>index</Link>
        &nbsp;
        <Link href={"/search"} prefetch={false}>search</Link>
        &nbsp;
        <Link href={"/book"}>book</Link>
        <div>
          <button onClick={onClickButton}>/test 페이지로 이동</button>
        </div>
      </header>
      <Component {...pageProps} />
    </>
  );
}
