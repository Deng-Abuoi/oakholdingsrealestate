import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Users, Building2, Globe, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-brand-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-brand-primary">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600573472592-401b489a3cdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Oak Holdings Headquarters"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
            About <span className="text-brand-accent">Oak Holdings</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            We are a premier real estate and relocation firm in Kenya, dedicated to delivering exceptional living spaces and seamless business setup solutions.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Luxury living room"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-brand-accent font-semibold tracking-wider uppercase text-sm mb-2">Our Story</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-primary mb-6">Setting the Standard for Luxury in Kenya</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Founded in Nairobi, Oak Holdings emerged from a vision to elevate the standard of living and business operations in Kenya. We recognized a growing need for properties that combine world-class design with local sensibilities.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, our portfolio spans the most prestigious neighborhoods in Nairobi, the serene coasts of Mombasa, and the lush landscapes of Kiambu. We don't just sell properties; we curate lifestyles and build foundations for success.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-brand-primary/10">
                <div className="flex gap-4">
                  <div className="bg-brand-background p-2 rounded-full shrink-0 h-10 w-10 flex items-center justify-center border border-brand-accent/30">
                    <Building2 className="h-5 w-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-primary">Premium Portfolio</h4>
                    <p className="text-sm text-gray-500 mt-1">Exclusive access to top-tier developments.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-brand-background p-2 rounded-full shrink-0 h-10 w-10 flex items-center justify-center border border-brand-accent/30">
                    <Globe className="h-5 w-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-primary">Relocation Experts</h4>
                    <p className="text-sm text-gray-500 mt-1">Smooth transitions for expats and returning residents.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-brand-accent font-semibold tracking-wider uppercase text-sm mb-2">Our Philosophy</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-primary mb-16">The Oak Values</h3>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Excellence",
                desc: "We pursue perfection in every detail, from the architectural design of our properties to the responsiveness of our customer service.",
                icon: <CheckCircle2 className="h-8 w-8 text-brand-accent" />
              },
              {
                title: "Integrity",
                desc: "Transparency and honesty form the bedrock of our operations. We build lasting relationships based on unwavering trust.",
                icon: <ShieldCheck className="h-8 w-8 text-brand-accent" />
              },
              {
                title: "Client-Centricity",
                desc: "Your goals are our priority. We listen, adapt, and deliver bespoke solutions tailored to your unique lifestyle or business needs.",
                icon: <Users className="h-8 w-8 text-brand-accent" />
              }
            ].map((value, i) => (
              <div key={i} className="flex flex-col items-center p-8 bg-brand-background rounded-2xl border border-brand-primary/5 transition-all hover:shadow-lg">
                <div className="bg-white p-4 rounded-full shadow-sm mb-6">
                  {value.icon}
                </div>
                <h4 className="text-xl font-heading font-bold text-brand-primary mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-primary text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">Ready to Find Your Next Home?</h2>
          <p className="text-gray-300 text-lg mb-10">
            Get in touch with our team of experts today and begin your journey with Oak Holdings.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/properties" 
              className="bg-brand-accent text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-brand-accent/90 transition-colors"
            >
              Browse Properties
            </Link>
            <Link 
              href="/contact" 
              className="bg-white/10 text-white border border-white/30 px-8 py-4 rounded-md font-semibold text-lg hover:bg-white/20 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
