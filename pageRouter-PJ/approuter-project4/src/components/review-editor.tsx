'use client';

import { createReviewAction } from "@/actions/create-review.action"
import style from "./review-editor.module.css"
import { useActionState, useEffect } from "react"

export default function ReviewEditor({bookId} : {bookId: string}){

  const [state, formAction, isPending] = useActionState(createReviewAction, null)

  // isPending : boolean => true :  서버 액션이 실행중일때, false : 서버 액션을 하고 있지 않을 때
  
  useEffect(()=>{
    if(state && !state.status) alert(state.error);
  },[state]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const confirmDelete = confirm(`댓글을 추가하시겠습니까?`);
    if (confirmDelete) {
      const form = e.currentTarget;
      form.requestSubmit(); // 폼을 강제로 제출
    }
  };

  return <section>
    {/* <form className={style.form_container} action={formAction}> */}
    <form className={style.form_container} action={formAction} onSubmit={handleSubmit}>
      <input type="hidden" name="bookId" value={bookId}/>
      <textarea disabled={isPending} required name="content" placeholder="리뷰 내용" />
      <div className={style.submit_container}>
        <input disabled={isPending} required type="text" name="author" placeholder="작성자" />
        <button disabled={isPending} type="submit">{isPending ? "..." : "작성하기"}</button>
      </div>
    </form>
  </section>
}