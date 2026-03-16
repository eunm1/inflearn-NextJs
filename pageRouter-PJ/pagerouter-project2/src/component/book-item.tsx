

/* 구조분해 할당을 이용하지 않고 type 생성하는 법법
interface ttt {
    [props: string] : string | number;
}

export default function BookItem(test : ttt){
    return <div>{test.title}</div>;
}

*/

import { BookData } from "@/types";
import Link from "next/link";
import style from "./book-item.module.css";

/* 구조분해 할당을 이용하여 타입 설정하는 법 */
export default function BookItem({
    id,
    title,
    subTitle,
    description,
    author,
    publisher,
    coverImgUrl
}:BookData){
    return( 
    <Link href={`/book/${id}`} className={style.container}>
        <img src={coverImgUrl} alt="" />
        <div>
            <div className={style.title}>{title}</div>
            <div className={style.subTitle}>{subTitle}</div>
            <br/>
            <div className={style.author}>
                {author} | {publisher}
            </div>
        </div>
    </Link>
    );
}