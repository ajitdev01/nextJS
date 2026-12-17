
export default async function page({params}:any) {
    const response = await params ;
    console.log(params);
    return (
        <>
            <h1>This is catchallrouter 
            </h1>

            <h2>Path : /{response.path.join('/')}</h2>
        </>
    )
}
