import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="bg-gradient-to-b from-[#fdfbfb] to-[#ebedee] pt-16 pb-24 overflow-hidden">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between">
          <div className="flex-1 min-w-[350px] mb-12 lg:mb-0 relative z-10">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
              New Collection 2026
            </span>
            <h1 className="text-6xl lg:text-7xl font-black leading-[1.1] mb-8 text-gray-900 tracking-tight">
              Redefine Your <br /> 
              <span className="text-primary">Urban Style</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              Experience the pinnacle of fashion engineering. VogueVault brings you exclusive designs that blend luxury with absolute comfort.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="btn !my-0 shadow-xl shadow-primary/30 hover:shadow-primary/50">
                Shop Collection &#8594;
              </Link>
              <Link href="/about" className="px-8 py-3 rounded-full border-2 border-gray-900 text-gray-900 font-bold hover:bg-gray-900 hover:text-white transition-all">
                Our Story
              </Link>
            </div>
            
            <div className="mt-12 flex gap-10 grayscale opacity-50">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">50k+</p>
                <p className="text-xs uppercase tracking-widest">Customers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">120+</p>
                <p className="text-xs uppercase tracking-widest">Brands</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 min-w-[350px] relative">
            <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
            <div className="relative group">
              <Image 
                src="/img/image1.png" 
                alt="VogueVault Feature" 
                width={700} 
                height={700} 
                priority
                className="w-full h-auto drop-shadow-2xl group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute bottom-10 -left-10 bg-white p-6 shadow-2xl rounded-2xl hidden lg:block animate-bounce-slow">
                <p className="text-sm font-bold text-gray-900">Premium Quality</p>
                <p className="text-xs text-gray-500">Handcrafted Essentials</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
