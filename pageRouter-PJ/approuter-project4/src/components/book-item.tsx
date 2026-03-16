import type { BookData } from "@/types";
import Link from "next/link";
import style from "./book-item.module.css";
import Image from "next/image";

export default function BookItem({
  id,
  title,
  subTitle,
  description,
  author,
  publisher,
  coverImgUrl,
}: BookData) {
  return (
    <Link href={`/book/${id}`} className={style.container}>
      {/* <img src={coverImgUrl} /> */}
      {/* Image 태그, 이미지의 용량을 정해줌 */}
      {/* 외부서버의 이미지를 사용하면 보안때문에 오류가 발생 => next config js에서 도메인 장전서 체크*/}
      <Image src={coverImgUrl} width={80} height={105} alt={ `도서 ${title}의 표지 이미지`}></Image>
      <div>
        <div className={style.title}>{title}</div>
        <div className={style.subTitle}>{subTitle}</div>
        <br />
        <div className={style.author}>
          {author} | {publisher}
        </div>
      </div>
    </Link>
  );
}
