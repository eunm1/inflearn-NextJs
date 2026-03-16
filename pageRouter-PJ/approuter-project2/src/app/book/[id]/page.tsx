import { notFound } from "next/navigation";
import style from "./page.module.css";

//generateStaticParams에 명시하지 않은 params가 들어오면 접근하지 못하게 막는 것
//다이나믹한 동작 불가
// 현재 프로젝트에서는 true여야 한다
// export const dynamicParams = false;

//아래 함수를 export하면 페이지를 빌드타임에 미리 생성해놓을 수 있다.
export function generateStaticParams(){
  return [{id : "1"},{id : "2"},{id : "3"},]
}

export default async function Page({ 
  params 
}: { 
  params: Promise<{ id: string | string[] }> 
}) {

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_SERVER_URL}/book/${ (await params).id}`);
  if(!response.ok){
    if(response.status == 404) notFound();
    return <div>오류가 발생했습니다 ... </div>
  }
  const { id, title, subTitle, description, author, publisher, coverImgUrl } = await response.json();
  

  return (
    <div className={style.container}>
      <div
        className={style.cover_img_container}
        style={{ backgroundImage: `url('${coverImgUrl}')` }}
      >
        <img src={coverImgUrl} />
      </div>
      <div className={style.title}>{title}</div>
      <div className={style.subTitle}>{subTitle}</div>
      <div className={style.author}>
        {author} | {publisher}
      </div>
      <div className={style.description}>{description}</div>
    </div>
  );
}
