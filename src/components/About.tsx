import React from 'react';
import { Award, Users, Globe, Heart } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Award className="h-8 w-8 text-yellow-500" />,
      title: "Premium Quality",
      description: "Every piece is crafted with the finest materials and attention to detail."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-500" />,
      title: "Expert Team",
      description: "Our designers bring decades of experience in luxury fashion."
    },
    {
      icon: <Globe className="h-8 w-8 text-green-500" />,
      title: "Global Reach",
      description: "Delivering premium fashion to customers worldwide."
    },
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Passion Driven",
      description: "Fashion is our passion, and it shows in every design."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              About LUXE
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2020, LUXE represents the pinnacle of contemporary fashion. 
              We believe that fashion is more than clothing—it's a form of self-expression 
              that empowers individuals to showcase their unique style and personality.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to create timeless pieces that blend classic elegance with 
              modern innovation, ensuring that every customer feels confident and 
              sophisticated in their style choices.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-rose-50 px-4 py-2 rounded-full">
                <span className="text-rose-600 font-semibold">10,000+ Happy Customers</span>
              </div>
              <div className="bg-blue-50 px-4 py-2 rounded-full">
                <span className="text-blue-600 font-semibold">50+ Countries</span>
              </div>
              <div className="bg-green-50 px-4 py-2 rounded-full">
                <span className="text-green-600 font-semibold">500+ Designs</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
              alt="Fashion Designer"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg">
              <div className="text-2xl font-bold text-rose-600">4+ Years</div>
              <div className="text-gray-600">of Excellence</div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4 group-hover:bg-gray-200 transition-colors duration-200">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}