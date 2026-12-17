



// type Props = {
//     Param: Promise<{ id: string }>
// }

// export default async function page({params}:props) {
//     const resolveid = await params;
//     const id  = resolveid.id;
//     return (
//         <>
//             <h1>Page Id : {id }</h1>
//         </>
//     )
// }










export default async function page({params}:Promise<{id:string}>) {
   const resolveParam = await params;
   const id = resolveParam.id;
  return (
    <>
    <h1>ID : {id}</h1>
    </>
  )
}
