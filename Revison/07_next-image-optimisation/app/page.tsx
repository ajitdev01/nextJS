import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert h-5 w-[100px]"
          src="/image.png"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        
        <img src="/image.png" alt="" height={200} 
        width={200} />
      </main>
    </div>
  );
}
