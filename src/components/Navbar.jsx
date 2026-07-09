import { FaCubes } from "react-icons/fa6";
import { IoMenu } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
import { useState } from "react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const services = [
  { name: "Web Development", href: "#web-dev", icon: "🌐" },
  { name: "Mobile Apps", href: "#mobile", icon: "📱" },
  { name: "Cloud Solutions", href: "#cloud", icon: "☁️" },
  { name: "AI & Automation", href: "#ai", icon: "🤖" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="p-2 bg-teal-50 rounded-xl group-hover:bg-teal-100 transition-colors">
              <FaCubes
                size={32}
                className="text-teal-600 group-hover:scale-110 transition-transform"
              />
            </div>
            <span className="text-3xl font-next font-bold text-navy tracking-tight">
              Main<span className="text-teal-600">Crafts</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link, index) => {
              if (link.name === "Services") {
                return (
                  <div key={index} className="relative group">
                    <button
                      className="px-4 py-2 rounded-lg text-gray-600 hover:text-navy hover:bg-gray-50 font-medium transition-all flex items-center gap-1"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {link.name}
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    <div
                      className="absolute top-full left-0 pt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                        {services.map((service, idx) => (
                          <a
                            key={idx}
                            href={service.href}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-teal-50 transition-colors group/item"
                          >
                            <span className="text-xl">{service.icon}</span>
                            <span className="text-gray-700 group-hover/item:text-teal-600 font-medium">
                              {service.name}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <a
                  key={index}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-gray-600 hover:text-navy hover:bg-gray-50 font-medium transition-all"
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-50 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? (
              <RxCross1 size={22} className="text-navy" />
            ) : (
              <IoMenu size={22} className="text-navy" />
            )}
          </button>
        </div>
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 border-t border-gray-100">
            <div className="space-y-1">
              {links.map((link, index) => {
                if (link.name === "Services") {
                  return (
                    <div key={index} className="space-y-1">
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-teal-50 hover:text-teal-600 font-medium transition-colors"
                      >
                        <span>Services</span>
                        <svg
                          className={`w-5 h-5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-200 ${
                          servicesOpen ? "max-h-[400px]" : "max-h-0"
                        }`}
                      >
                        <div className="ml-4 space-y-1 border-l-2 border-teal-200 pl-4">
                          {services.map((service, idx) => (
                            <a
                              key={idx}
                              href={service.href}
                              onClick={closeMenu}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                            >
                              <span>{service.icon}</span>
                              <span>{service.name}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <a
                    key={index}
                    href={link.href}
                    onClick={closeMenu}
                    className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-teal-50 hover:text-teal-600 font-medium transition-colors"
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
