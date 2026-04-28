import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Maximize } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Property } from "@/lib/properties";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/properties/${property.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:shadow-xl">
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-transparent opacity-60" />
          
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {property.status === "selling-fast" && (
              <Badge variant="gold">Selling Fast</Badge>
            )}
            {property.status === "sold-out" && (
              <Badge variant="default" className="bg-red-900 text-white">Sold Out</Badge>
            )}
          </div>
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="font-heading text-xl font-semibold mb-1">{property.title}</h3>
            <div className="flex items-center text-sm text-gray-200">
              <MapPin className="mr-1 h-4 w-4 text-brand-accent" />
              {property.location}
            </div>
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-xl font-bold text-brand-primary">
              ${property.priceUSD.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500">
              (KSh {property.priceKSh.toLocaleString()})
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-1.5">
              <Bed className="h-4 w-4 text-brand-accent" />
              <span>{property.bedrooms.join(', ')} Beds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize className="h-4 w-4 text-brand-accent" />
              <span>{property.sizeSqm} sqm</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
