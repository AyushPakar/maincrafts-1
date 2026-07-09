import React from "react";
import Cards from "./cards";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRocket,
  faMobileScreen,
  faCloudUploadAlt,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";

const cardsContent = [
  {
    icon: faRocket,
    title: "Rapid Development",
    description:
      "Launch your product faster with our streamlined development process and modern tech stack.",
  },
  {
    icon: faMobileScreen,
    title: "Mobile-First Design",
    description:
      "Flawless experience across all devices with responsive, mobile-first approach.",
  },
  {
    icon: faCloudUploadAlt,
    title: "Cloud-Native",
    description:
      "Scalable cloud solutions that grow with your business. Deploy anywhere, anytime.",
  },
  {
    icon: faShieldAlt,
    title: "Enterprise Security",
    description:
      "Bank-grade security with advanced encryption, authentication, and compliance.",
  },
];

function Features() {
  return (
    <section className="m-0 p-0">
      <div className="min-h-screen w-full py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-[90%] md:w-[85%] lg:w-[70%] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-teal-50 text-teal-600 border border-teal-100 mb-4">
              <span className="w-2 h-2 bg-teal-500 rounded-full mr-2 animate-pulse" />
              Why MainCrafts
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4">
              ⚡ Build For Impact
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Modern, scalable solutions designed for the future. From startups
              to enterprises, we accelerate your digital transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cardsContent.map((card, index) => (
              <Cards
                key={index}
                icon={<FontAwesomeIcon icon={card.icon} className="w-6 h-6" />}
                title={card.title}
                description={card.description}
                color="teal"
              />
            ))}
          </div>
        </div>
      </div>
      <footer className="w-full bg-navy text-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2025 MainCrafts. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-teal-400 transition-colors">
                Privacy Policy
              </a>
              <span className="text-white/20">|</span>
              <a href="#" className="hover:text-teal-400 transition-colors">
                Terms
              </a>
              <span className="text-white/20">|</span>
              <a href="#" className="hover:text-teal-400 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Features;
