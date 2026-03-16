export default async function Page({
    params,
}:{params : Promise<{id : string}>}){
    const { id } = await params
    return <div>pen/{id} page 입니다</div>
}