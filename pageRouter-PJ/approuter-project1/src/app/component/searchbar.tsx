"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Searchbar(){
    const router = useRouter();
    //사용자의 입력을 보관하는 상호작용이 적용됨
    const [search, setSearch] = useState("");
    const onChangeSearch = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setSearch(e.target.value)
    }

    const onSubmit = () =>{
        router.push(`/search?q=${search}`);
    }

    return <div>
        <input type="text" onChange={onChangeSearch} value={search}/>
        <button onClick={onSubmit}>검색</button>
    </div>
}