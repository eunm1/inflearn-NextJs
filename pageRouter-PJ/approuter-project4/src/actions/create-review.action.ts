"use server";

import { error } from "console";
import { revalidatePath, revalidateTag } from "next/cache";

export async function  createReviewAction(status: any, formData:FormData) { //useAction을 사용하기 때문에 status값이 첫번째 인수로 들어가진다
    //클라이언트에서는 호출만하고 정보를 전달받지 않는다
    //서버에서만 동작하기 때문에 보안에 좋다

    const bookId = formData.get("bookId")?.toString();

    //'content' is declared but its value is never read.
    //formData.get("content")에 내용이 있으면 string 타입으로 변환한다
    const content = formData.get("content")?.toString();
    const author = formData.get("author")?.toString();
    console.log(formData);

    if(!bookId || !content || ! author){
        return {
            status : false, //상태 정보 반환
            error : ""
        }
    }

    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_SERVER_URL}/review`,{
        method:"POST",
        body : JSON.stringify({bookId, content, author})
        })

        if(!response.ok){
            throw new Error(response.statusText);
        }

        //1. 특정 주소에 해당하는 페이지만 재검증
        revalidatePath(`/book/${bookId}`); //페이지 재 검증

        //2. 특정 경로의 모든 동적 페이지를 재검증
        // revalidatePath("/book/[id]", 'page');

        // //3. 특정 레이아웃을 갖는 모든 페이지를 재검증
        // revalidatePath("/(with-searchbar)", "layout");

        // //4. 모든 데이터를 재검증
        // revalidatePath("/", "layout");

        // //5. 태그 기준, 데이터 캐시 재검증
        // revalidateTag(`review-${bookId}`);

        return {
            status : true, //상태 정보 반환
            error : ""
        }
    } catch (error) {
        return {
            status : false, //상태 정보 반환
            error : "리뷰저장에 실패했습니다."
        }
    }
}