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
} from "lucide-react";

const services = [
  {
    icon: ClipboardCheck,
    title: "Building Surveys",
    description:
      "Comprehensive RICS Level 2 and Level 3 surveys tailored for commercial properties.",
  },
  {
    icon: Users,
    title: "Party Wall Matters",
    description:
      "Expert guidance on party wall agreements and dispute resolution.",
  },
  {
    icon: Search,
    title: "Due Diligence",
    description:
      "Thorough property investigations for informed acquisition decisions.",
  },
  {
    icon: FileCheck,
    title: "Contract Administration",
    description:
      "Full contract administration from tender to final account settlement.",
  },
  {
    icon: Flame,
    title: "Fire Insurance Valuations",
    description:
      "Accurate reinstatement cost assessments for insurance purposes.",
  },
  {
    icon: Building,
    title: "Project Management",
    description:
      "End-to-end project delivery ensuring quality, time, and cost control.",
  },
  {
    icon: Calendar,
    title: "Planned Maintenance",
    description: "Strategic maintenance programmes to preserve asset value.",
  },
  {
    icon: Eye,
    title: "Project Monitoring",
    description:
      "Professional oversight ensuring projects meet specifications and budgets.",
  },
  {
    icon: FileText,
    title: "Schedules of Condition",
    description: "Detailed property condition records for lease agreements.",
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
  {
    icon: Scale,
    title: "Litigation Support",
    description:
      "Expert witness services and technical support for property disputes.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 lg:py-32 bg-gray-50 scroll-mt-25 md:scroll-mt-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-[#0A2463] mb-4 sm:mb-6 text-3xl sm:text-4xl lg:text-5xl">
            Services
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Comprehensive surveying solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white px-6 py-6 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="bg-[#0A2463] w-10 h-10 rounded flex items-center justify-center mb-4">
                  <Icon className="size-5 text-white" />
                </div>
                <h3 className="text-[#0A2463] mb-2 text-lg">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
