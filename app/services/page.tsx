import HeroSection from "@/components/hero-section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Shield,
  Cloud,
  Code,
  Database,
  Cpu,
  Zap,
  Globe,
  ArrowRight,
  CheckCircle,
  Rocket,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Transform your business with intelligent automation, predictive analytics, and custom AI models.",
    features: [
      "Custom AI Model Development",
      "Natural Language Processing",
      "Computer Vision",
      "Predictive Analytics",
      "MLOps & Model Deployment",
    ],
    price: "Starting at $25,000",
    gradient: "from-purple-500 to-pink-500",
    popular: true,
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description:
      "Scalable, resilient cloud infrastructure designed for enterprise-grade performance and security.",
    features: [
      "Multi-Cloud Strategy",
      "Kubernetes Orchestration",
      "Serverless Computing",
      "Auto-scaling Solutions",
      "24/7 Monitoring",
    ],
    price: "Starting at $15,000",
    gradient: "from-blue-500 to-cyan-500",
    popular: false,
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description:
      "Comprehensive security frameworks protecting your digital assets with advanced threat detection.",
    features: [
      "Zero-Trust Architecture",
      "Penetration Testing",
      "Compliance Management",
      "Incident Response",
      "Security Audits",
    ],
    price: "Starting at $20,000",
    gradient: "from-red-500 to-orange-500",
    popular: false,
  },
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "Bespoke applications built with cutting-edge technologies and modern development practices.",
    features: [
      "Full-Stack Development",
      "API Design & Integration",
      "Mobile Applications",
      "Progressive Web Apps",
      "Legacy Modernization",
    ],
    price: "Starting at $30,000",
    gradient: "from-green-500 to-emerald-500",
    popular: false,
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Transform raw data into actionable insights with advanced analytics and real-time processing.",
    features: [
      "Data Pipeline Design",
      "Real-time Analytics",
      "Data Warehousing",
      "ETL/ELT Processes",
      "Business Intelligence",
    ],
    price: "Starting at $18,000",
    gradient: "from-yellow-500 to-orange-500",
    popular: false,
  },
  {
    icon: Zap,
    title: "DevOps & Automation",
    description:
      "Streamline your development lifecycle with advanced CI/CD pipelines and infrastructure automation.",
    features: [
      "CI/CD Pipeline Setup",
      "Infrastructure as Code",
      "Container Orchestration",
      "Monitoring & Alerting",
      "Performance Optimization",
    ],
    price: "Starting at $12,000",
    gradient: "from-indigo-500 to-purple-500",
    popular: false,
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Analysis",
    description:
      "Deep dive into your business requirements, technical challenges, and strategic objectives.",
    icon: Globe,
  },
  {
    step: "02",
    title: "Architecture Design",
    description:
      "Create comprehensive technical blueprints and system architecture documentation.",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Agile Development",
    description:
      "Iterative development with continuous integration and regular stakeholder feedback.",
    icon: Code,
  },
  {
    step: "04",
    title: "Deployment & Support",
    description:
      "Seamless deployment with ongoing monitoring, maintenance, and optimization.",
    icon: Rocket,
  },
];

export default function Services() {
  return (
    <div className="bg-slate-900">
      <HeroSection
        title="Enterprise IT Services"
        subtitle="Technology Solutions That Scale"
        description="From AI-powered applications to cloud-native infrastructure, we deliver enterprise-grade solutions that drive digital transformation and competitive advantage."
        buttonText="Schedule Consultation"
        buttonLink="/contact"
      />

      {/* Services Grid */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive technology solutions designed for the modern
              enterprise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className={cn(
                  "group glass-effect hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-4 border-white/10 relative overflow-hidden",
                  service.popular && "ring-2 ring-blue-400/50"
                )}
              >
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    POPULAR
                  </div>
                )}

                <CardHeader>
                  <div
                    className={`w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br ${service.gradient} p-4 group-hover:scale-110 transition-transform duration-300 pulse-glow`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-sm text-gray-300"
                      >
                        <CheckCircle className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-white/10 pt-6">
                    <p className="text-lg font-bold gradient-text mb-4">
                      {service.price}
                    </p>
                    <Link href="/contact">
                      <Button className="w-full group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A proven methodology that ensures successful delivery of complex
              technology projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((phase, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    {phase.step}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                    <phase.icon className="h-4 w-4 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
                  {phase.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Technology <span className="gradient-text">Stack</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Cutting-edge tools and frameworks powering our solutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              "React",
              "Node.js",
              "Python",
              "AWS",
              "Docker",
              "Kubernetes",
              "TensorFlow",
              "PostgreSQL",
              "Redis",
              "GraphQL",
              "TypeScript",
              "Next.js",
            ].map((tech, index) => (
              <div
                key={index}
                className="glass-effect p-4 rounded-xl border border-white/10 hover:border-blue-400/50 transition-all duration-300 group text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors duration-300">
                  {tech}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
