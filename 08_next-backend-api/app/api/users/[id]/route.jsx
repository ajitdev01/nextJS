// export async function GET(request, { params }) {
//     // make a api call  now
//     const { id } = await params;

//    async function getAPi(id) {
//         const api = `https://jsonplaceholder.typicode.com/users/${id}`;
//         const response = await fetch(api);
//         const data = await response.json();
//         console.log(data)
//     }
//     getAPi(id)


//     return Response.json({
//         id: id,
//         messgae: "Hey I LOVE YOU NILAM"
//     })
// }



export async function GET(request, { params }) {
    const { id } = await params; // Next.js 15

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    const data = await response.json();

    return Response.json(data);
}