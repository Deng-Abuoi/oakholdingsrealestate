import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Building2, TrendingUp, ShieldCheck } from "lucide-react";
import { getFeaturedProperties } from "@/lib/properties";
import { PropertyCard } from "@/components/properties/PropertyCard";

export default function Home() {
  const featuredProperties = getFeaturedProperties();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Real Estate"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-primary/60 mix-blend-multiply" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight">
            Discover Exceptional <br/>
            <span className="text-brand-accent italic">Living Spaces</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Oak Holdings specializes in luxury real estate, premium business setups, and seamless relocation services across Nairobi, Mombasa, and Kiambu.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/properties" 
              className="bg-brand-accent text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-brand-accent/90 transition-colors w-full sm:w-auto text-center"
            >
              View Properties
            </Link>
            <a 
              href="https://wa.me/254723230184?text=Hi%20Oak%20Holdings%2C%20I%27m%20interested%20in%20learning%20more" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-white/20 transition-colors w-full sm:w-auto text-center flex items-center justify-center gap-2"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Trust & Services Strip */}
      <section className="bg-brand-primary text-white py-12 border-y border-brand-accent/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center p-4">
              <Building2 className="h-8 w-8 text-brand-accent mb-4" />
              <h3 className="text-xl font-heading font-semibold mb-2">Luxury Real Estate</h3>
              <p className="text-sm text-gray-300">Premium properties in Kenya's most sought-after neighborhoods.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <TrendingUp className="h-8 w-8 text-brand-accent mb-4" />
              <h3 className="text-xl font-heading font-semibold mb-2">Business Setup</h3>
              <p className="text-sm text-gray-300">Expert guidance for establishing your enterprise seamlessly.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <ShieldCheck className="h-8 w-8 text-brand-accent mb-4" />
              <h3 className="text-xl font-heading font-semibold mb-2">Relocation Services</h3>
              <p className="text-sm text-gray-300">End-to-end support for a smooth transition to your new home.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-brand-accent font-semibold tracking-wider uppercase text-sm mb-2">Exclusive Collection</h2>
              <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-primary">Featured Listings</h3>
            </div>
            <Link 
              href="/properties" 
              className="mt-4 md:mt-0 flex items-center gap-2 text-brand-primary hover:text-brand-accent transition-colors font-semibold"
            >
              View all properties <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-brand-accent font-semibold tracking-wider uppercase text-sm mb-2">The Oak Standard</h2>
              <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-primary mb-6">Uncompromising Quality & Amenities</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Every Oak Holdings property is designed with your lifestyle in mind. From state-of-the-art fitness centers to reliable backup utilities, we ensure that your living experience is nothing short of exceptional.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Fully Equipped Gyms", 
                  "Swimming Pools", 
                  "24/7 Security & CCTV", 
                  "Backup Generators", 
                  "Borehole Water Supply", 
                  "High-speed Elevators"
                ].map((amenity, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-accent" />
                    <span className="text-brand-primary font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-10">
                <Link 
                  href="/about" 
                  className="inline-flex items-center gap-2 border border-brand-primary text-brand-primary px-6 py-3 rounded-md font-semibold hover:bg-brand-primary hover:text-white transition-colors"
                >
                  Learn More About Us
                </Link>
              </div>
            </div>
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Amenities"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
