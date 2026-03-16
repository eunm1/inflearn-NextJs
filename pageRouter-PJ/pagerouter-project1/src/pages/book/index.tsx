import Link from "next/link";

export default function Page(){
    return (
        <>
            <div>
                <Link href={"/book/1"}>id</Link>
                &nbsp;
                <Link href={"/book/pen"}>pen</Link>
                &nbsp;
                <Link href={"/book/card"}>card</Link>
            </div>
            <h1>book index</h1>
        </>

    )
}