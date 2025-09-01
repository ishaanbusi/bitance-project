import HeroSection from '@/components/hero-section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Brain, Shield, Cloud, Database, Zap, Globe } from 'lucide-react';

const projects = [
  {
    title: 'AI-Powered Trading Platform',
    description: 'Real-time algorithmic trading platform with machine learning risk assessment and portfolio optimization.',
    image: 'https://images.pexels.com/photos/6802042/pexels-photo-6802042.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Python', 'TensorFlow', 'React', 'WebSocket', 'PostgreSQL'],
    category: 'FinTech',
    icon: Brain,
    gradient: 'from-purple-500 to-pink-500',
    metrics: ['99.9% Uptime', '2ms Latency', '$50M+ Processed'],
  },
  {
    title: 'Enterprise Security Suite',
    description: 'Zero-trust security platform with AI-driven threat detection and automated incident response.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Go', 'Kubernetes', 'Elasticsearch', 'React', 'gRPC'],
    category: 'Cybersecurity',
    icon: Shield,
    gradient: 'from-red-500 to-orange-500',
    metrics: ['10M+ Events/Day', '99.99% Detection Rate', '< 1s Response Time'],
  },
  {
    title: 'Multi-Cloud Orchestration',
    description: 'Hybrid cloud management platform enabling seamless workload distribution across AWS, Azure, and GCP.',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Terraform', 'Kubernetes', 'Go', 'Vue.js', 'Prometheus'],
    category: 'Cloud Infrastructure',
    icon: Cloud,
    gradient: 'from-blue-500 to-cyan-500',
    metrics: ['3 Cloud Providers', '500+ Instances', '99.95% SLA'],
  },
  {
    title: 'Real-time Analytics Engine',
    description: 'High-performance data processing platform handling billions of events with sub-second query response.',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Apache Kafka', 'ClickHouse', 'Python', 'React', 'Docker'],
    category: 'Big Data',
    icon: Database,
    gradient: 'from-yellow-500 to-orange-500',
    metrics: ['1B+ Events/Day', '100ms Query Time', '10TB+ Data'],
  },
  {
    title: 'IoT Fleet Management',
    description: 'Comprehensive IoT platform managing 100,000+ connected devices with predictive maintenance.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Node.js', 'MQTT', 'InfluxDB', 'React', 'TensorFlow'],
    category: 'IoT',
    icon: Zap,
    gradient: 'from-green-500 to-emerald-500',
    metrics: ['100K+ Devices', '99.8% Uptime', '30% Cost Reduction'],
  },
  {
    title: 'Global CDN Platform',
    description: 'Edge computing network delivering content with ultra-low latency across 50+ global locations.',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Rust', 'Redis', 'Nginx', 'React', 'Terraform'],
    category: 'Edge Computing',
    icon: Globe,
    gradient: 'from-indigo-500 to-purple-500',
    metrics: ['50+ Edge Locations', '10ms Global Latency', '99.99% Availability'],
  },
];

export default function Portfolio() {
  return (
    <div className="bg-slate-900">
      <HeroSection
        title="Our Portfolio"
        subtitle="Engineering Excellence in Action"
        description="Explore our collection of groundbreaking projects that showcase our expertise in AI, cloud computing, cybersecurity, and enterprise software development."
        buttonText="Start Your Project"
        buttonLink="/contact"
      />

      {/* Portfolio Grid */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group glass-effect hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-6 border-white/10 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${project.gradient} p-2`}>
                      <project.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-blue-500/20 border border-blue-400/30 text-blue-300 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {project.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="text-center">
                        <div className="text-xs font-bold text-blue-400">{metric}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all duration-300">
                      <ExternalLink className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                      Live Demo
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 border-blue-400/50 text-blue-300 hover:bg-blue-500/10 hover:text-white transition-all duration-300">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-effect p-12 rounded-3xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="group">
                <h3 className="text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">500+</h3>
                <p className="text-gray-300 font-medium">Enterprise Projects</p>
              </div>
              <div className="group">
                <h3 className="text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">99.9%</h3>
                <p className="text-gray-300 font-medium">System Reliability</p>
              </div>
              <div className="group">
                <h3 className="text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">24/7</h3>
                <p className="text-gray-300 font-medium">Global Support</p>
              </div>
              <div className="group">
                <h3 className="text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">6</h3>
                <p className="text-gray-300 font-medium">Years Innovation</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}