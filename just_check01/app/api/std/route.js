export async function GET() {
    // const api = `http://localhost/LAMP/Data/API/Day6_API/db/Student.php`;
    const api = `https://nilam.infinityfree.me/db/Student.php`; /// live api uri
    const resposne = await fetch(api);
    const data = await resposne.json();

    return Response.json(data);

} 
