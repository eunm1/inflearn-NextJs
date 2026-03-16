import Link from "next/link";
import { useRouter } from "next/router"


export default function Page(){

    const router = useRouter();
    console.log(router);
    const { id } = router.query;

    console.log(id);

    return(
    <>
        <div>
            <Link href={"/book/pen/1"}>pen</Link>
        </div>
        <h1>pen Id { id }</h1>
    </> 
    )
}