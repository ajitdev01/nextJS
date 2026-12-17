
export default function Home() {
const MONGO_URI = process.env.MONGO_URI;
console.log(MONGO_URI)
  return (
    <>
      This Is Home
    </>
  );
}
