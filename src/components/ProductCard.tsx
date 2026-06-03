import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
}

export default function ProductCard({ id, name, price, image, rating }: ProductCardProps) {
  return (
    <div className="flex-1 min-w-[200px] p-5 hover:-translate-y-2 transition-transform cursor-pointer group">
      <Link href={`/products/${id}`}>
        <div className="overflow-hidden rounded-lg mb-4">
          <Image 
            src={image} 
            alt={name} 
            width={300} 
            height={400} 
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform"
          />
        </div>
        <h4 className="font-semibold text-gray-800 mb-2">{name}</h4>
        <div className="flex text-primary mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < rating ? 'fill-primary' : 'text-gray-300'}`} 
            />
          ))}
        </div>
        <p className="text-gray-900 font-bold">${price.toFixed(2)}</p>
      </Link>
    </div>
  );
}
