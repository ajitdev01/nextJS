export async function GET(request, { params }) {
    const { id } = await params;
    const api = `http://localhost/LAMP/Data/API/Day6_API/db/Student.php/${id}`;
    const resposne = await fetch(api);
    const data = await resposne.json();

    return Response.json(data);
}