//server 컴포넌트인 경우에는 서버측에서 사전 렌더링을 위해서만 한번 실행되기 때문에

import ClientComponent from "@/app/component/client-component";

//비동기적으로 동작해서 async 를 붙일 수 있다
export default async function Page({
    searchParams,
}:{ searchParams: Promise<{q? : string}> }){
    const { q } = await searchParams;
    return <div>Search Page : {q}

        <ClientComponent>
            <>test</>
        </ClientComponent>
    </div>
}