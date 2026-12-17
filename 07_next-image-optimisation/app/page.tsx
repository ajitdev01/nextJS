import Image from "next/image";

export default function Home() {
  return (
  <>
  {/* <img src="test1.png" alt="" /> */}
  
  {/* /// Net wokr resos file diifrence */}
  <Image src={'/test1.png'} width={200} height={200}  alt="This is a pic"/>
  </>
  );
}
