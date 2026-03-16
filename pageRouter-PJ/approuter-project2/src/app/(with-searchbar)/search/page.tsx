// import books from "@/mock/books.json";
import BookItem from "@/components/book-item";
import { BookData } from "@/types";
import { delay } from "@/util/delay";

// export const dynamic = 'force-static';

//static 페이지로 사용할 수 없다
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
  }>;
}) {
  await delay(1300); //페이지 스트리밍 테스트
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_SERVER_URL}/book/search?q=${(await searchParams).q}`,
    {cache : "force-cache"}
  );
  // 한버 조회된 값을 캐시에 데이터를 저장함으로써 최적화를 할 수 있다
  if(!response.ok){
    return <div>오류가 발생했습니다 ... </div>
  }
  const books : BookData[] = await response.json();

  return (
    <div>
      {books.map((book) => (
        <BookItem key={book.id} {...book} />
      ))}
    </div>
  );
}
