"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

type ContactFormInputs = {
  name: string;
  email: string;
  phone: string;
  property: string;
  message: string;
};

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormInputs>();

  const onSubmit = async (data: ContactFormInputs) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // In a real app, you'd send this to an API endpoint
    console.log("Form data:", data);
    
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div className="bg-brand-background min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary mb-4">Get in Touch</h1>
          <p className="text-gray-600 text-lg">
            Whether you are looking for a luxury property, business setup assistance, or relocation services, our expert team is here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-10">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-primary/10">
              <h2 className="text-2xl font-heading font-bold text-brand-primary mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-brand-background p-3 rounded-full shrink-0 h-12 w-12 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-primary">Phone & WhatsApp</h3>
                    <p className="text-gray-600 mt-1">Mon-Fri from 8am to 6pm.</p>
                    <a href="tel:+254723230184" className="text-brand-accent font-medium mt-1 inline-block hover:underline">
                      +254 723 230 184
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-brand-background p-3 rounded-full shrink-0 h-12 w-12 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-primary">Email</h3>
                    <p className="text-gray-600 mt-1">Our friendly team is here to help.</p>
                    <a href="mailto:info@oakholdings.co.ke" className="text-brand-accent font-medium mt-1 inline-block hover:underline">
                      info@oakholdings.co.ke
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-brand-background p-3 rounded-full shrink-0 h-12 w-12 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-primary">Office</h3>
                    <p className="text-gray-600 mt-1">Come say hello at our office HQ.</p>
                    <p className="text-brand-accent font-medium mt-1">
                      Nairobi, Kenya
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-primary text-white p-8 rounded-2xl shadow-xl">
              <h2 className="text-2xl font-heading font-bold mb-4">Direct WhatsApp</h2>
              <p className="text-gray-300 mb-6">
                Need immediate assistance? Reach out to us directly on WhatsApp for a quick response.
              </p>
              <a 
                href="https://wa.me/254723230184?text=Hi%20Oak%20Holdings%2C%20I%20have%20an%20enquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full bg-brand-accent text-white py-3 rounded-md font-semibold hover:bg-brand-accent/90 transition-colors gap-2"
              >
                <MessageSquare className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-brand-primary/5">
            <h2 className="text-2xl font-heading font-bold text-brand-primary mb-6">Send an Enquiry</h2>
            
            {isSuccess && (
              <div className="bg-green-50 border border-green-200 text-green-800 rounded-md p-4 mb-6">
                Thank you! Your enquiry has been sent. We will get back to you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-brand-primary mb-2">Full Name</label>
                <Input 
                  {...register("name", { required: "Name is required" })} 
                  placeholder="John Doe"
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-brand-primary mb-2">Email</label>
                  <Input 
                    type="email"
                    {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })} 
                    placeholder="john@example.com"
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-primary mb-2">Phone Number</label>
                  <Input 
                    type="tel"
                    {...register("phone", { required: "Phone is required" })} 
                    placeholder="+254 700 000 000"
                    className={errors.phone ? "border-red-500" : ""}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-primary mb-2">Property of Interest (Optional)</label>
                <Input 
                  {...register("property")} 
                  placeholder="e.g. The Oak Residences"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-primary mb-2">Message</label>
                <Textarea 
                  {...register("message", { required: "Message is required" })} 
                  placeholder="How can we help you?"
                  className={errors.message ? "border-red-500 min-h-[120px]" : "min-h-[120px]"}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <Button type="submit" variant="default" className="w-full h-12 text-base" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
