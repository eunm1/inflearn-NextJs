import GlobalLayout from "@/component/global-layout";
import "@/styles/globals.css";
import { NextPage } from "next";
import type { AppProps } from "next/app";
import { ReactNode } from "react";

/**
 * NextPage : 컴포넌트 기본 타입
 * & : 교집합
 * { getLayout: (page: ReactNode) => ReactNode;} : ReactNode 타입의 메서드가 추가된 getLayout이라는 타입을 정의
 */
type NextPageWithLayout = NextPage & { 
  //getLayout이라는 타입이 존재할것임을 추가
  // typeScript 타입 union 같은것..?
  // getLayout이라는 타입이 없을 수도 있으니 ?처리
  getLayout?: (page: ReactNode) => ReactNode;
}

export default function App({ Component, pageProps }: AppProps & { Component: NextPageWithLayout}) {
  //App 컴포넌트가 갖는 props : Component, pageProps가 갖는 타입을 AppProps & { Component: NextPageWithLayout} 으로 확장한다는 의미

  // 현재 접속요청이 온 페이지 역할을 하는 컴포넌트를 인수로...
  console.log(Component.getLayout);

  const getLayout = Component.getLayout ?? ((page : ReactNode)=>page);

  return (
    <GlobalLayout>
      
      { 
        // 방법 1 const getLayout = Component.getLayout ?? ((page : ReactNode)=>page);
        getLayout( <Component {...pageProps} />)

        //방법 2 const getLayout = Component.getLayout
        // getLayout ? getLayout( <Component {...pageProps} />) : <Component {...pageProps} />
      }
    </GlobalLayout>
  );
}
