
export default async function page({params}) {
    const {id} = await params;
    console.log(id);
    return (
        <>
        <h1>This Id Based Route  id :{id} </h1>
      </>
    )
}
