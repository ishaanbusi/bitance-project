'use client';

import HeroSection from '@/components/hero-section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Calendar, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! Our team will contact you within 24 hours to discuss your project.');
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Global Headquarters',
      content: 'Silicon Valley Tech Center\n1 Hacker Way, Suite 500\nMenlo Park, CA 94025',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: '24/7 Support Hotline',
      content: '+1 (555) TECH-NOW\n+1 (555) 832-4669',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Mail,
      title: 'Email Contact',
      content: 'hello@technova.com\nsupport@technova.com',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Monday - Friday\n6:00 AM - 10:00 PM PST\nWeekend Emergency Support',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="bg-slate-900">
      <HeroSection
        title="Let's Build the Future"
        subtitle="Together We Innovate"
        description="Ready to transform your business with cutting-edge technology? Our team of experts is standing by to architect your digital transformation journey."
      />

      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-bold text-white mb-8">
                Get In <span className="gradient-text">Touch</span>
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="glass-effect border-white/10 hover:bg-white/10 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.gradient} p-3 group-hover:scale-110 transition-transform duration-300 pulse-glow`}>
                          <info.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
                            {info.title}
                          </h3>
                          <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                            {info.content}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="glass-effect border-white/10 hover:bg-white/5 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center pulse-glow">
                      <MessageSquare className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-white">
                        Start Your Project
                      </CardTitle>
                      <CardDescription className="text-gray-300">
                        Tell us about your vision and we'll make it reality
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-white font-medium">Full Name *</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className="mt-2 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 transition-all duration-300"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-white font-medium">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="mt-2 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 transition-all duration-300"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="company" className="text-white font-medium">Company</Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          className="mt-2 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 transition-all duration-300"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <Label htmlFor="service" className="text-white font-medium">Service Needed *</Label>
                        <Select onValueChange={(value) => handleChange('service', value)}>
                          <SelectTrigger className="mt-2 bg-white/5 border-white/20 text-white focus:border-blue-400 transition-all duration-300">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-white/20">
                            <SelectItem value="ai-ml">AI & Machine Learning</SelectItem>
                            <SelectItem value="cloud-architecture">Cloud Architecture</SelectItem>
                            <SelectItem value="cybersecurity">Cybersecurity Solutions</SelectItem>
                            <SelectItem value="custom-software">Custom Software Development</SelectItem>
                            <SelectItem value="data-engineering">Data Engineering</SelectItem>
                            <SelectItem value="devops">DevOps & Automation</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="budget" className="text-white font-medium">Project Budget</Label>
                        <Select onValueChange={(value) => handleChange('budget', value)}>
                          <SelectTrigger className="mt-2 bg-white/5 border-white/20 text-white focus:border-blue-400 transition-all duration-300">
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-white/20">
                            <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                            <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                            <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                            <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                            <SelectItem value="500k+">$500,000+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="timeline" className="text-white font-medium">Project Timeline</Label>
                        <Select onValueChange={(value) => handleChange('timeline', value)}>
                          <SelectTrigger className="mt-2 bg-white/5 border-white/20 text-white focus:border-blue-400 transition-all duration-300">
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-white/20">
                            <SelectItem value="asap">ASAP (Rush Project)</SelectItem>
                            <SelectItem value="1-3months">1-3 Months</SelectItem>
                            <SelectItem value="3-6months">3-6 Months</SelectItem>
                            <SelectItem value="6-12months">6-12 Months</SelectItem>
                            <SelectItem value="12months+">12+ Months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-white font-medium">Project Details *</Label>
                      <Textarea
                        id="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className="mt-2 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 transition-all duration-300 resize-none"
                        placeholder="Describe your project requirements, technical challenges, and business objectives..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-lg py-4 font-semibold transition-all duration-300 transform hover:scale-105 glow-effect"
                    >
                      <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-xl text-gray-300">
              Everything you need to know about working with TechNova
            </p>
          </div>
          
          <div className="space-y-6">
            {[
              {
                question: 'What makes TechNova different from other IT companies?',
                answer: 'We specialize in cutting-edge technologies like AI/ML, advanced cloud architectures, and enterprise security. Our team consists of former Silicon Valley engineers with deep expertise in emerging technologies.',
              },
              {
                question: 'How do you ensure project security and compliance?',
                answer: 'We follow zero-trust security principles, maintain ISO 27001 certification, and implement security-by-design in all our solutions. Every project undergoes rigorous security audits and compliance validation.',
              },
              {
                question: 'Can you integrate with our existing enterprise systems?',
                answer: 'Absolutely. We specialize in enterprise integrations and have extensive experience with legacy system modernization, API development, and seamless data migration strategies.',
              },
              {
                question: 'What level of support do you provide post-deployment?',
                answer: 'We offer 24/7 enterprise support with guaranteed SLAs, proactive monitoring, automatic scaling, security updates, and dedicated technical account management.',
              },
              {
                question: 'How do you handle scalability and performance optimization?',
                answer: 'Our solutions are built cloud-native with auto-scaling capabilities, performance monitoring, and optimization built-in. We design for enterprise scale from day one.',
              },
            ].map((faq, index) => (
              <Card key={index} className="glass-effect border-white/10 hover:bg-white/10 transition-all duration-300 group">
                <CardContent className="p-8">
                  <h3 className="text-lg font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
                    {faq.question}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 via-orange-600/20 to-yellow-600/20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="glass-effect border-red-400/30 hover:bg-white/10 transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center pulse-glow">
                  <Zap className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Emergency Technical Support</h3>
              <p className="text-gray-300 mb-6">
                Critical system down? Our emergency response team is available 24/7 for enterprise clients.
              </p>
              <Button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 font-semibold px-8 py-3 transition-all duration-300 transform hover:scale-105">
                <Phone className="mr-2 h-5 w-5" />
                Call Emergency Line
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}