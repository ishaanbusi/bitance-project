import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRight,
  Blocks,
  Shield,
  Smartphone,
  Bot,
  Palette,
  Gamepad2,
  Globe,
  Users,
  TrendingUp,
  Award,
  Code,
  Cpu,
  Layers,
  Play,
  Star,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    icon: Blocks,
    title: "Blockchain Development",
    description:
      "Custom blockchain networks, smart contracts, and DeFi platforms tailored to your business needs.",
    gradient: "from-purple-500 to-pink-500",
    items: [
      "ICO / IDO",
      "Custom Blockchain Networks",
      "Smart Contracts",
      "DeFi Platforms",
    ],
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description:
      "Comprehensive security services including penetration testing and blockchain security audits.",
    gradient: "from-red-500 to-orange-500",
    items: [
      "Blockchain Security",
      "Penetration Testing",
      "Security Audits",
      "Vulnerability Assessment",
    ],
    image:
      "https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Cross-platform web and mobile applications built with cutting-edge technologies.",
    gradient: "from-blue-500 to-cyan-500",
    items: [
      "Web Applications",
      "Mobile Apps",
      "Progressive Web Apps",
      "API Development",
    ],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    icon: Bot,
    title: "AI & Machine Learning",
    description:
      "Intelligent applications leveraging AI/ML to automate processes and drive insights.",
    gradient: "from-green-500 to-emerald-500",
    items: [
      "AI Applications",
      "Machine Learning Models",
      "Data Analytics",
      "Automation Systems",
    ],
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    icon: Palette,
    title: "Digital Assets & NFTs",
    description:
      "NFT development, marketplaces, staking platforms, and custom token creation.",
    gradient: "from-yellow-500 to-orange-500",
    items: [
      "NFT Development",
      "NFT Marketplaces",
      "Token Creation",
      "Staking Platforms",
    ],
    image: "cc",
  },
  {
    icon: Gamepad2,
    title: "Gaming & Metaverse",
    description:
      "Immersive gaming experiences and metaverse solutions for the digital future.",
    gradient: "from-indigo-500 to-purple-500",
    items: [
      "Game Development",
      "Metaverse Platforms",
      "Virtual Worlds",
      "Gaming Ecosystems",
    ],
    image:
      "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
];

const technologies = [
  { name: "Solidity", level: 95 },
  { name: "React.js", level: 98 },
  { name: "Node.js", level: 95 },
  { name: "Python", level: 92 },
  { name: "Rust", level: 88 },
  { name: "Flutter", level: 90 },
];

const stats = [
  { icon: Code, value: "500+", label: "Projects Completed" },
  { icon: Users, value: "200+", label: "Satisfied Clients" },
  { icon: Globe, value: "25+", label: "Countries Served" },
  { icon: Award, value: "35+", label: "Team Size" },
];

const featuredServices = [
  "ICO / IDO Development",
  "Farming and Staking",
  "Custom Blockchain Networks",
  "Web & Mobile Apps",
  "NFT Development",
  "DeFi Platforms",
  "Crypto Exchanges",
  "Crypto Wallets",
  "Custom Tokens",
  "Blockchain Security",
  "Metaverse Development",
  "AI/ML Applications",
];

const portfolioImages = [
  {
    title: "Blockchain Solutions",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Blockchain",
  },
  {
    title: "AI Applications",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "AI/ML",
  },
  {
    title: "Mobile Apps",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Development",
  },
  {
    title: "NFT Platforms",
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "NFT",
  },
];

export default function Home() {
  return (
    <div className="bg-purple-900">
      {/* Hero Banner Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Bitance Labs Hero Banner"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Where Innovation{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Never Stops
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-blue-300 mb-8">
            Bitance Labs - Your Digital Transformation Partner
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Connecting your unique ideas to communities through cutting-edge
            blockchain, AI, and software development solutions. We transform
            visionary concepts into reality.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="https://bitancelabs.com/contact">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 font-semibold px-10 py-6 text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                Get Bitance Solutions
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>

            <Link href="https://bitancelabs.com/work">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-400/50 text-blue-300 hover:bg-blue-500/10 hover:text-white font-semibold px-10 py-6 text-xl transition-all duration-300 backdrop-blur-sm"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Company Intro Video Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Experience <span className="gradient-text">Bitance Labs</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
              Watch how we&apos;re revolutionizing the blockchain and software
              development landscape
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden glass-effect border border-white/20 group">
              <iframe
                src="https://www.youtube.com/embed/ls2Gfql2qFQ?autoplay=0&mute=1&controls=1&showinfo=0&rel=0"
                title="Bitance Labs Introduction"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Rest of your existing sections remain the same */}
      {/* Services Overview with Images */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-800" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Our Services
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Providing cutting-edge creative and innovative solutions to
              support your business ideas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group glass-effect hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-2 border-white/10 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                  <div
                    className={`absolute top-4 right-4 w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} p-3 group-hover:scale-110 transition-transform duration-300 pulse-glow`}
                  >
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300 leading-relaxed mb-4">
                    {service.description}
                  </CardDescription>
                  <ul className="text-sm text-gray-400 space-y-1">
                    {service.items.map((item, idx) => (
                      <li key={idx} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="https://bitancelabs.com/service">
              <Button
                size="lg"
                variant="outline"
                className="border-blue-400/50 text-blue-300 hover:bg-blue-500/10 hover:text-white font-semibold px-8 py-4 text-lg transition-all duration-300 backdrop-blur-sm"
              >
                Explore More Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Continue with all your other sections... */}
      {/* I'll include the rest of your sections exactly as they were */}

      {/* Portfolio Gallery */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-cyan-900/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="gradient-text">Work Portfolio</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Wide range of products showcasing our expertise across different
              technologies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioImages.map((item, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-xl overflow-hidden glass-effect border border-white/10 hover:border-blue-400/50 transition-all duration-300"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                </div>
                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    size="sm"
                    className="bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="https://bitancelabs.com/work">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 font-semibold px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105"
              >
                Explore More Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Complete <span className="gradient-text">Solution Suite</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From blockchain to AI, we cover the full spectrum of modern
              technology solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {featuredServices.map((service, index) => (
              <Link key={index} href="https://bitancelabs.com/service">
                <div className="glass-effect p-4 rounded-xl border border-white/10 hover:border-blue-400/50 transition-all duration-300 group cursor-pointer hover:bg-white/5">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full group-hover:scale-150 transition-transform duration-300" />
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                      {service}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Expertise */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-blue-900/30 to-cyan-900/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Technology <span className="gradient-text">Expertise</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Our 35+ strong workforce specializes in cutting-edge
                technologies across blockchain, web development, and emerging
                tech
              </p>

              <div className="space-y-6">
                {technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="glass-effect p-6 rounded-xl border border-white/10 hover:border-blue-400/50 transition-all duration-300 group"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors duration-300">
                        {tech.name}
                      </h3>
                      <span className="text-blue-400 font-bold">
                        {tech.level}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${tech.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square relative rounded-2xl overflow-hidden glass-effect border border-white/20">
                <Image
                  src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Technology Stack"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white text-lg font-semibold mb-2">
                    Technologies We Master
                  </p>
                  <p className="text-gray-300 text-sm">
                    Solidity • Rust • JavaScript • Python • React • Node.js •
                    Flutter • Unity
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              We Take Pride in Our Numbers
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Building trust through proven results and satisfied clients
              worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow">
                  <stat.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-5xl font-bold gradient-text mb-3">
                  {stat.value}
                </h3>
                <p className="text-gray-300 font-medium text-lg">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Image */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-cyan-900/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] relative rounded-2xl overflow-hidden glass-effect border border-white/20">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Bitance Labs Team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  </div>
                  <p className="text-white font-semibold">
                    Trusted by Industry Leaders
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                About <span className="gradient-text">Bitance Labs</span>
              </h2>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  Bitance Labs is the ultimate white-label solution for all your
                  software development projects. We pride ourselves on top-notch
                  problem-solving expertise to produce the best innovative
                  designs, customized perfectly to our client's goals and
                  aspirations.
                </p>
                <p>
                  We envision a future where IT development projects extend as a
                  form of human expression. We put our passion for software
                  development into purpose, making client ideas into reality by
                  providing creative, non-replicable solutions.
                </p>
                <p>
                  Our highly motivated and dedicated teams meticulously conduct
                  research and surveys to always bring optimum satisfaction to
                  all undertaken projects across blockchain development, AI/ML
                  systems, cybersecurity, and digital asset creation.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 glass-effect rounded-xl border border-white/10">
                  <Layers className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-white font-semibold">Innovative</p>
                  <p className="text-gray-400 text-sm">Solutions</p>
                </div>
                <div className="text-center p-4 glass-effect rounded-xl border border-white/10">
                  <Cpu className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <p className="text-white font-semibold">Cutting-edge</p>
                  <p className="text-gray-400 text-sm">Technology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-effect p-12 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Time to <span className="gradient-text">Bitance</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Ready to transform your innovative ideas into reality? Join
                industry leaders who trust Bitance Labs for their digital
                transformation journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="https://bitancelabs.com/contact">
                  <Button
                    size="lg"
                    className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 font-semibold px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 glow-effect"
                  >
                    Start Your Project
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </Link>
                <Link href="https://bitancelabs.com/work">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-blue-400/50 text-blue-300 hover:bg-blue-500/10 hover:text-white font-semibold px-8 py-4 text-lg transition-all duration-300 backdrop-blur-sm"
                  >
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 relative">
        <div className="absolute inset-0 bg-slate-800/50" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Subscribe to Our Newsletter
          </h3>
          <p className="text-gray-300 mb-8">
            Stay updated with the latest in blockchain, AI, and emerging
            technologies
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 backdrop-blur-sm"
            />
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-6 py-3 font-semibold transition-all duration-300">
              Subscribe Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
