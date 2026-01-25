"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardCheck,
  Users,
  Search,
  FileCheck,
  Flame,
  Building,
  Calendar,
  Eye,
  FileText,
  ScrollText,
  AlertTriangle,
  Scale,
  ChevronDown,
} from "lucide-react";

const serviceCategories = [
  {
    category: "Building & Technical",
    services: [
      {
        icon: ClipboardCheck,
        title: "Building Surveys",
        description:
          "Comprehensive RICS Level 2 and Level 3 surveys tailored for commercial properties.",
      },
      {
        icon: FileCheck,
        title: "Contract Administration",
        description:
          "Full contract administration from tender to final account settlement.",
      },
      {
        icon: Building,
        title: "Project Management",
        description:
          "End-to-end project delivery ensuring quality, time, and cost control.",
      },
      {
        icon: Eye,
        title: "Project Monitoring",
        description:
          "Professional oversight ensuring projects meet specifications and budgets.",
      },
    ],
  },
  {
    category: "Property & Lease",
    services: [
      {
        icon: Search,
        title: "Due Diligence",
        description:
          "Thorough property investigations for informed acquisition decisions.",
      },
      {
        icon: FileText,
        title: "Schedules of Condition",
        description:
          "Detailed property condition records for lease agreements.",
      },
      {
        icon: ScrollText,
        title: "Lease Advice",
        description:
          "Expert guidance on commercial lease obligations and opportunities.",
      },
      {
        icon: AlertTriangle,
        title: "Dilapidations",
        description:
          "Comprehensive lease end dilapidations advice and negotiations.",
      },
    ],
  },
  {
    category: "Specialist Services",
    services: [
      {
        icon: Users,
        title: "Party Wall Matters",
        description:
          "Expert guidance on party wall agreements and dispute resolution.",
      },
      {
        icon: Flame,
        title: "Fire Insurance Valuations",
        description:
          "Accurate reinstatement cost assessments for insurance purposes.",
      },
      {
        icon: Calendar,
        title: "Planned Maintenance",
        description:
          "Strategic maintenance programmes to preserve asset value.",
      },
      {
        icon: Scale,
        title: "Litigation Support",
        description:
          "Expert witness services and technical support for property disputes.",
      },
    ],
  },
];

export function Services() {
  const [openService, setOpenService] = useState(null);

  const toggleService = (categoryIndex, serviceIndex) => {
    const key = `${categoryIndex}-${serviceIndex}`;
    setOpenService(openService === key ? null : key);
  };

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 bg-blue-950 scroll-mt-25 md:scroll-mt-10"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-white mb-3 text-2xl sm:text-3xl lg:text-4xl">
            Services
          </h2>
          <p className="text-white/70 text-sm sm:text-base">
            Comprehensive surveying solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 sm:p-6"
            >
              {/* Category Title */}
              <h3 className="text-white text-lg sm:text-xl mb-6 pb-4 border-b border-white/10">
                {category.category}
              </h3>

              {/* Services List */}
              <div className="space-y-2">
                {category.services.map((service, serviceIndex) => {
                  const Icon = service.icon;
                  const key = `${categoryIndex}-${serviceIndex}`;
                  const isOpen = openService === key;

                  return (
                    <div
                      key={serviceIndex}
                      className="border-b border-white/10 last:border-0"
                    >
                      <button
                        onClick={() =>
                          toggleService(categoryIndex, serviceIndex)
                        }
                        className="w-full flex items-center justify-between py-3 px-2 hover:bg-white/5 transition-colors text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-white/10 w-9 h-9 rounded flex items-center justify-center flex-shrink-0">
                            <Icon className="size-4 text-white" />
                          </div>
                          <h4 className="text-white text-sm sm:text-base">
                            {service.title}
                          </h4>
                        </div>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <ChevronDown className="size-4 text-white/70" />
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-2 pb-3 pl-14">
                              <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                                {service.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
