import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Bed, Maximize, CheckCircle2, ChevronLeft, Calendar } from "lucide-react";
import { getPropertyBySlug } from "@/lib/properties";
import { Badge } from "@/components/ui/Badge";

export default async function PropertyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const whatsappMessage = `Hi Oak Holdings, I'm interested in ${property.title} in ${property.location}.`;
  const whatsappUrl = `https://wa.me/254723230184?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="bg-brand-background min-h-screen">
      {/* Top Bar Navigation */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <Link href="/properties" className="inline-flex items-center text-sm font-medium text-brand-primary hover:text-brand-accent transition-colors">
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to Properties
        </Link>
      </div>

      {/* Image Gallery Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[50vh] md:h-[60vh]">
          <div className="md:col-span-2 relative h-full rounded-l-2xl overflow-hidden">
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full">
            {property.images.slice(1, 3).map((img, idx) => (
              <div key={idx} className={`relative h-1/2 ${idx === 0 ? 'rounded-tr-2xl' : 'rounded-br-2xl'} overflow-hidden`}>
                <Image
                  src={img}
                  alt={`${property.title} - View ${idx + 2}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary mb-3">
                    {property.title}
                  </h1>
                  <div className="flex items-center text-gray-600 text-lg">
                    <MapPin className="mr-2 h-5 w-5 text-brand-accent" />
                    {property.location}
                  </div>
                </div>
                {property.status !== "available" && (
                  <Badge variant={property.status === "selling-fast" ? "gold" : "default"}>
                    {property.status === "selling-fast" ? "Selling Fast" : "Sold Out"}
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap gap-6 py-6 border-y border-brand-primary/10 mt-8">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-3 rounded-full shadow-sm border border-brand-primary/5">
                    <Bed className="h-6 w-6 text-brand-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Bedrooms</p>
                    <p className="font-medium text-brand-primary">{property.bedrooms.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white p-3 rounded-full shadow-sm border border-brand-primary/5">
                    <Maximize className="h-6 w-6 text-brand-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Size from</p>
                    <p className="font-medium text-brand-primary">{property.sizeSqm} sqm</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-heading font-bold text-brand-primary mb-6">Property Amenities</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-accent" />
                    <span className="text-brand-primary">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar / Pricing */}
          <div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-brand-primary/5 sticky top-24">
              <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-2">Starting Price</h3>
              <div className="mb-6">
                <div className="text-4xl font-bold text-brand-primary mb-1">
                  ${property.priceUSD.toLocaleString()}
                </div>
                <div className="text-lg text-gray-500">
                  KSh {property.priceKSh.toLocaleString()}
                </div>
              </div>

              {property.paymentPlan && (
                <div className="bg-brand-background rounded-lg p-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-brand-accent mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-brand-primary mb-1">Payment Plan Available</h4>
                      <p className="text-sm text-gray-600">{property.paymentPlan}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center bg-brand-primary text-brand-background py-4 rounded-md font-semibold hover:bg-brand-primary/90 transition-colors"
                >
                  Enquire via WhatsApp
                </a>
                <a 
                  href="tel:+254723230184"
                  className="w-full block text-center border border-brand-primary text-brand-primary py-4 rounded-md font-semibold hover:bg-brand-primary/5 transition-colors"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
