import HeroSection from "@/components/hero-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Award,
  Target,
  Users,
  Lightbulb,
  Rocket,
  Globe,
  Brain,
  Shield,
  Code,
  Cpu,
  Layers,
  Blocks,
  Bot,
  Palette,
  Gamepad2,
  Smartphone,
} from "lucide-react";
import Image from "next/image";

const values = [
  {
    icon: Blocks,
    title: "Blockchain Innovation",
    description:
      "Pioneering blockchain solutions with smart contracts, DeFi platforms, and custom network development.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Brain,
    title: "AI-Powered Solutions",
    description:
      "Leveraging artificial intelligence and machine learning to create intelligent, automated systems.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Security Excellence",
    description:
      "Comprehensive cybersecurity services with blockchain security audits and penetration testing.",
    gradient: "from-red-500 to-orange-500",
  },
  {
    icon: Rocket,
    title: "Client-Centric Approach",
    description:
      "Customized solutions perfectly tailored to our clients' goals and aspirations with optimum satisfaction.",
    gradient: "from-green-500 to-emerald-500",
  },
];

const services = [
  {
    icon: Blocks,
    title: "Blockchain Development",
    technologies: ["Solidity", "Rust", "Aptos", "Smart Contracts"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Web & Mobile Development",
    technologies: ["React.js", "Vue.js", "Flutter", "Angular"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Bot,
    title: "AI/ML Systems",
    technologies: [
      "Python",
      "TensorFlow",
      "Machine Learning",
      "Data Analytics",
    ],
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    technologies: ["Unity", "Unreal Engine", "C++", "Game Design"],
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Palette,
    title: "Creative Services",
    technologies: ["Adobe Suite", "Figma", "Video Production", "Graphics"],
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    technologies: ["Security Audits", "Penetration Testing", "Threat Analysis"],
    gradient: "from-red-500 to-orange-500",
  },
];

const technologies = [
  "Solidity",
  "Rust",
  "Aptos",
  "JavaScript",
  "Node.js",
  "React.js",
  "Vue.js",
  "Python",
  "Java",
  "C/C++",
  "Flutter",
  "Angular",
  "Truffle",
  "IPFS",
  "Ganache",
  "Chainlink",
  "Redux",
  "Express",
  "PHP",
  "Laravel",
  "MySQL",
  "MongoDB",
  "GraphQL",
  "AWS",
  "Git",
  "WordPress",
  "Figma",
  "Adobe Suite",
  "Unity",
  "Unreal Engine",
];

const achievements = [
  { icon: Code, title: "500+ Projects", description: "Successfully Delivered" },
  { icon: Users, title: "35+ Experts", description: "Multi-Technology Team" },
  { icon: Globe, title: "Global Reach", description: "Worldwide Client Base" },
  {
    icon: Award,
    title: "Innovation Focus",
    description: "Cutting-edge Solutions",
  },
];

const team = [
  {
    name: "Vidit Kumar",
    role: "Director & Co-Founder",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    expertise: "Blockchain Architecture",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    name: "Mudita Srivastava",
    role: "Director & Co-Founder",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b977?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    expertise: "Strategic Operations",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Technical Lead",
    role: "Chief Technology Officer",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    expertise: "AI/ML & Development",
    gradient: "from-cyan-500 to-blue-500",
  },
];

export default function About() {
  return (
    <div className="bg-slate-900">
      <HeroSection
        title="Bitance Backstage"
        subtitle="About the Company"
        description="Bitance Labs is the ultimate white-label solution for all your software development projects. We pride ourselves on top-notch problem-solving expertise to produce the best innovative designs, customized perfectly to our client's goals and aspirations."
        showParticles={true}
      />

      {/* Company Story Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Our <span className="gradient-text">Mission</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  Bitance Labs is the ultimate white-label solution for all your
                  software development projects. We pride ourselves on top-notch
                  problem-solving expertise to produce the best innovative
                  designs, customized perfectly to our client's goals and
                  aspirations.
                </p>
                <p>
                  Our highly motivated and dedicated teams meticulously conduct
                  research and surveys to always bring optimum satisfaction to
                  all undertaken projects. We envision a future where IT
                  development projects extend as a form of human expression.
                </p>
                <p>
                  We provide a wide range of IT development and cybersecurity
                  services for businesses operating in the digital world, from
                  blockchain development to AI/ML systems, ensuring
                  comprehensive digital transformation solutions.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="glass-effect p-8 rounded-3xl border border-white/10 relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Bitance Labs team collaboration"
                  width={800}
                  height={600}
                  className="rounded-2xl shadow-2xl object-cover"
                />
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center pulse-glow">
                  <Brain className="h-12 w-12 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-cyan-900/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="gradient-text">Service Portfolio</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              From blockchain development to AI systems, we deliver
              comprehensive technology solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group glass-effect hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-2 border-white/10"
              >
                <CardHeader className="text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${service.gradient} p-4 group-hover:scale-110 transition-transform duration-300 pulse-glow`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {service.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="inline-block bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full px-3 py-1 text-xs text-blue-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="gradient-text">Core Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that drive our innovation and define our commitment
              to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group glass-effect hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-4 border-white/10"
              >
                <CardHeader className="text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${value.gradient} p-4 group-hover:scale-110 transition-transform duration-300 pulse-glow`}
                  >
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-blue-900/30 to-cyan-900/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Technology <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-12">
              Our 35+ strong workforce comprises specialists across multiple
              technologies, ensuring comprehensive solutions for every project
              requirement.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Technologies We Master
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {technologies.map((tech, index) => (
                <div
                  key={index}
                  className="text-center p-3 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-400/20 hover:border-blue-400/50 transition-all duration-300 group"
                >
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm font-medium">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Company <span className="gradient-text">Achievements</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Building trust through proven results and innovative solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow">
                  <achievement.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
                  {achievement.title}
                </h3>
                <p className="text-gray-300">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-cyan-900/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Meet Our <span className="gradient-text">Leadership</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The visionary minds driving Bitance Labs forward with innovation
              and expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="group glass-effect hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-6 border-white/10 overflow-hidden"
              >
                <CardHeader className="text-center relative">
                  <div className="relative mx-auto mb-6">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${member.gradient} rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300`}
                    />
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="relative w-32 h-32 rounded-full mx-auto object-cover border-4 border-white/20 group-hover:border-white/40 transition-all duration-300"
                    />
                  </div>
                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {member.name}
                  </CardTitle>
                  <p className="text-blue-400 font-medium mb-2">
                    {member.role}
                  </p>
                  <div className="inline-block bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full px-3 py-1">
                    <span className="text-blue-300 text-sm">
                      {member.expertise}
                    </span>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Vision */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-effect p-12 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Our <span className="gradient-text">Vision</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
                We envision a future where IT development projects extend as a
                form of human expression. Our specialists design the best
                solutions, focusing on the needs of the client, ensuring that
                every project becomes a masterpiece of innovation and
                functionality.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="text-center p-6 glass-effect rounded-xl border border-white/10">
                  <Layers className="h-10 w-10 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">Innovation</h3>
                  <p className="text-gray-400 text-sm">
                    Cutting-edge solutions
                  </p>
                </div>
                <div className="text-center p-6 glass-effect rounded-xl border border-white/10">
                  <Users className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">Client Focus</h3>
                  <p className="text-gray-400 text-sm">Customized perfection</p>
                </div>
                <div className="text-center p-6 glass-effect rounded-xl border border-white/10">
                  <Target className="h-10 w-10 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">Excellence</h3>
                  <p className="text-gray-400 text-sm">Optimum satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
