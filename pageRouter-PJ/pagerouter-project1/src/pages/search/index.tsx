import { useRouter } from "next/router"
// import { useRouter } from "next/navigation" //AppRouter에서 사용용

export default function Page(){

    const router = useRouter();
    console.log(router);

    const { q } = router.query; // 구조분해 할당을 이용해서 값 가져오기기

    console.log(" q : " , q);
    /**
     * http://localhost:3000/search?query=test 로 호출하면
     * useRouter를 통해 값을 가져올 수 있다
     */

    return <h1>Search</h1>
}