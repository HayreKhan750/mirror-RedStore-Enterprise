import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

export default function Home() {
  const featuredProducts = [
    { id: "1", name: "Red Printed T-Shirt", price: 50.00, image: "/img/product-1.jpg", rating: 4 },
    { id: "2", name: "HRX Sports Shoes", price: 75.00, image: "/img/product-2.jpg", rating: 5 },
    { id: "3", name: "Modern Track Pants", price: 45.00, image: "/img/product-3.jpg", rating: 4 },
    { id: "4", name: "Blue Printed T-Shirt", price: 50.00, image: "/img/product-4.jpg", rating: 4 },
  ];

  return (
    <main>
      <Header />
      <Hero />
      
      {/* Featured Categories */}
      <div className="py-16 bg-white">
        <div className="container">
          <div className="flex flex-wrap gap-8 justify-between">
            <div className="flex-1 min-w-[250px] overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform">
              <Image src="/img/category-1.jpg" alt="Category 1" width={400} height={500} className="w-full h-auto" />
            </div>
            <div className="flex-1 min-w-[250px] overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform">
              <Image src="/img/category-2.jpg" alt="Category 2" width={400} height={500} className="w-full h-auto" />
            </div>
            <div className="flex-1 min-w-[250px] overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform">
              <Image src="/img/category-3.jpg" alt="Category 3" width={400} height={500} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-16">
        <div className="container">
          <h2 className="text-center text-3xl font-bold mb-12 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-primary">
            Featured Products
          </h2>
          <div className="flex flex-wrap gap-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>

      {/* Offer Section */}
      <div className="bg-gradient-to-b from-white to-[#ffd6d6] py-16 my-20">
        <div className="container">
          <div className="flex flex-wrap items-center justify-around">
            <div className="flex-1 min-w-[300px]">
              <Image src="/img/exclusive.png" alt="Exclusive Offer" width={500} height={500} className="w-full h-auto" />
            </div>
            <div className="flex-1 min-w-[300px] text-center md:text-left px-5">
              <p className="text-primary font-semibold mb-2">Exclusively Available on RedStore</p>
              <h1 className="text-5xl font-bold mb-5">Smart Band 4</h1>
              <small className="block mb-8 text-gray-600">
                The Mi Smart Band 4 features a 39.9% larger (than Mi Band 3) AMOLED color full-touch display with adjustable brightness, so everything is as clear as can be.
              </small>
              <button className="btn">Buy Now &#8594;</button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
