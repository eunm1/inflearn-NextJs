"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";

export default function Error({error, reset}:{error:Error; reset:()=>void;}){

    const router = useRouter();

    useEffect(()=>{
        console.log(error);
    },[error]);

    return (
        <div>
            <h3>검색과정에서 발생했습니다.</h3>
            <button onClick={()=> reset()}>클라이언트만 초기화</button>
            <br/>
            <button onClick={()=> window.location.reload()}>브라우저 새로고침</button>
            <br/>
            <button onClick={()=> {
                startTransition(() => { //startTransition : router.refresh()와 reset 메서드가 동시에 이루어진다
                    router.refresh(); 
                    reset();
                }, );
            }}>next 서버에게 서버 컴포넌트만 다시 요청</button>
            {/** 
             * router.refresh() : 현재 페이지에 필요한 서버 컴포넌트들을 다시 불러옴
             * reset() : 에러상태를 초기화, 컴포넌트들을 다시 렌더링
             */}
        </div>
    )
}