'use client';

import { deleteReviewAction } from "@/actions/delete-review.action";
import { useActionState, useEffect, useRef } from "react";

export default function ReviewItemDeleteButton({reviewId, bookId}:{reviewId : number; bookId:number;}){

    //button이 아닌 태그를 form submit 하는 방법
    const formRef = useRef<HTMLFormElement>(null);

    const [state, formData, isPending] = useActionState(deleteReviewAction, null);

    useEffect(()=>{
        if(state && !state.status) alert(state.error);
    },[state]);

    const handleSubmit = (current: HTMLFormElement | null) => {
        const confirmDelete = confirm(`댓글을 정말 삭제하시겠습니까?`);
        if (confirmDelete && current) {
            current.requestSubmit(); // 폼을 강제로 제출
        }
    };
    
    return (
        <form ref={formRef} action={formData}>
            <input type="hidden" name="reviewId" value={reviewId}/>
            <input hidden name="bookId" value={bookId} readOnly/>
            {
                isPending ? (
                    <div>...</div>
                ) : (
                    <div onClick={()=>handleSubmit(formRef.current)}>삭제하기</div>
                )
            }
            {/* {<div onClick={()=>formRef.current?.requestSubmit()}>삭제하기</div>} */}
        </form>
    );
}
