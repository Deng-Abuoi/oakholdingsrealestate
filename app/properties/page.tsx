"use client";

import { useState } from "react";
import { properties, getAllLocations } from "@/lib/properties";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Input } from "@/components/ui/Input";

export default function PropertiesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [bedroomFilter, setBedroomFilter] = useState("All");

  const locations = ["All", ...getAllLocations()];
  const bedrooms = ["All", "1", "2", "3", "4", "5+"];

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          property.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLocation = locationFilter === "All" || property.location.includes(locationFilter);
    
    const matchesBedrooms = bedroomFilter === "All" || 
      (bedroomFilter === "5+" ? property.bedrooms.some(b => b >= 5) : property.bedrooms.includes(parseInt(bedroomFilter)));

    return matchesSearch && matchesLocation && matchesBedrooms;
  });

  return (
    <div className="bg-brand-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary mb-4">Our Properties</h1>
          <p className="text-gray-600">
            Explore our exclusive collection of luxury properties across Kenya's most desirable locations.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-12 flex flex-col md:flex-row gap-4 border border-brand-primary/10">
          <div className="flex-1">
            <label className="block text-sm font-medium text-brand-primary mb-1">Search</label>
            <Input 
              placeholder="Search by name or location..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="w-full md:w-48">
            <label className="block text-sm font-medium text-brand-primary mb-1">Location</label>
            <select 
              className="flex h-10 w-full rounded-md border border-brand-primary/20 bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div className="w-full md:w-32">
            <label className="block text-sm font-medium text-brand-primary mb-1">Bedrooms</label>
            <select 
              className="flex h-10 w-full rounded-md border border-brand-primary/20 bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent"
              value={bedroomFilter}
              onChange={(e) => setBedroomFilter(e.target.value)}
            >
              {bedrooms.map(bed => (
                <option key={bed} value={bed}>{bed}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-xl font-heading text-brand-primary mb-2">No properties found</h3>
            <p className="text-gray-500">Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
