import { useRouter } from "next/router"

/**
 * index.tsx가 없어도 /card 페이지에 도달가능
 * /card/1
 * /card/1/231/123
 * @returns 
 */
export default function Page(){

    const router = useRouter();
    console.log(router);
    const { id } = router.query;

    console.log(id);

    return <h1>card Id { id }</h1>
}