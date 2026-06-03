import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="bg-gradient-to-b from-white to-[#ffd6d6] pt-10 pb-20">
      <div className="container">
        <div className="flex flex-wrap items-center justify-around">
          <div className="flex-1 min-w-[300px] mb-10 md:mb-0">
            <h1 className="text-5xl font-bold leading-[60px] my-6 text-[#333]">
              Give Your Workout <br /> A New Style!
            </h1>
            <p className="text-gray-600 mb-8 max-w-md">
              Success isn't always about greatness. It's about consistency. Consistent hard work gains success. Greatness will come.
            </p>
            <Link href="/products" className="btn">
              Explore Now &#8594;
            </Link>
          </div>
          <div className="flex-1 min-w-[300px]">
            <Image 
              src="/img/image1.png" 
              alt="RedStore Hero" 
              width={600} 
              height={600} 
              priority
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
