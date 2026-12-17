export default async function page({params}){

    const {id} = await params;

    console.log(id)

    return (
        <>
        <h1>page : {id}</h1>
        </>
    )
}