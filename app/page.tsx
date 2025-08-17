"use client"

import React, { useState, useEffect } from 'react';
import { Pill, Users, Smartphone, TrendingUp, CheckCircle, Menu, X, ArrowRight, Shield, Clock, Zap, Building2, Heart, Stethoscope, Package, Star, Sparkles } from 'lucide-react';

const PharmacyAutomationLanding = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const observeElement = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(prev => ({ ...prev, [elementId]: entry.isIntersecting }));
        },
        { threshold: 0.1 }
      );
      observer.observe(element);
    }
  };

  useEffect(() => {
    ['features', 'pricing', 'testimonials'].forEach(observeElement);
  }, []);

  const features = [
    {
      icon: <Package className="w-8 h-8 text-blue-600" />,
      title: "Smart Inventory Management",
      description: "Automated tracking and expiry alerts prevent stock-outs and reduce waste by up to 40%",
      delay: "0ms"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-green-600" />,
      title: "Digital Storefront",
      description: "Transform your pharmacy with online ordering and delivery integration",
      delay: "200ms"
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-600" />,
      title: "Safe Prescriptions",
      description: "Pharmacist validation and e-prescription integration reduce counterfeit risks",
      delay: "400ms"
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-600" />,
      title: "Medication Reminders",
      description: "Improve patient adherence with automated reminders and refill notifications",
      delay: "600ms"
    }
  ];

  const pricingTiers = [
    {
      name: "Starter",
      price: "₦10,000",
      period: "/month",
      description: "Perfect for small pharmacies",
      features: [
        "Basic inventory tracking",
        "Patient reminders",
        "WhatsApp integration",
        "Basic analytics",
        "Email support"
      ],
      popular: false,
      delay: "0ms"
    },
    {
      name: "Professional",
      price: "₦30,000",
      period: "/month",
      description: "Most popular for growing pharmacies",
      features: [
        "Everything in Starter",
        "E-commerce storefront",
        "Advanced analytics",
        "Delivery integration",
        "Priority support",
        "Multi-user access"
      ],
      popular: true,
      delay: "200ms"
    },
    {
      name: "Enterprise",
      price: "₦50,000",
      period: "/month",
      description: "For pharmacy chains",
      features: [
        "Everything in Professional",
        "Multi-branch management",
        "Custom integrations",
        "Dedicated account manager",
        "24/7 phone support",
        "Advanced reporting"
      ],
      popular: false,
      delay: "400ms"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Adaora Okeke",
      role: "Chief Pharmacist, MediCare Pharmacy",
      content: "Our inventory management improved by 60% and patient satisfaction increased significantly with automated reminders.",
      avatar: "AO",
      delay: "0ms"
    },
    {
      name: "Ibrahim Hassan",
      role: "Owner, City Health Pharmacy",
      content: "The digital storefront doubled our online sales within 3 months. The platform pays for itself.",
      avatar: "IH",
      delay: "200ms"
    },
    {
      name: "Dr. Grace Nwodo",
      role: "Hospital Administrator",
      content: "E-prescription integration streamlined our workflow and reduced medication errors by 40%.",
      avatar: "GN",
      delay: "400ms"
    }
  ];

  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-20 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 4}s`
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" 
             style={{ transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)` }} />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" 
             style={{ transform: `translate(${-scrollY * 0.1}px, ${scrollY * 0.03}px)` }} />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" 
             style={{ transform: `translate(${scrollY * 0.05}px, ${-scrollY * 0.08}px)` }} />
      </div>

      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-xl border-b border-white/20 sticky top-0 z-50 transition-all duration-300 shadow-lg shadow-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2 group">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-xl transform group-hover:scale-110 transition-all duration-300 group-hover:rotate-12 shadow-lg">
                <Pill className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                PharmaFlow
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 relative group">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 relative group">
                Pricing
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 relative group">
                Testimonials
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-2 rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 relative overflow-hidden group backdrop-blur-sm">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            <button 
              className="md:hidden transform transition-transform duration-300 hover:scale-110"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white/80 backdrop-blur-xl border-t border-white/20 animate-slideDown shadow-lg">
            <div className="px-4 py-4 space-y-4">
              <a href="#features" className="block text-gray-700 hover:text-blue-600 transition-colors py-2">Features</a>
              <a href="#pricing" className="block text-gray-700 hover:text-blue-600 transition-colors py-2">Pricing</a>
              <a href="#testimonials" className="block text-gray-700 hover:text-blue-600 transition-colors py-2">Testimonials</a>
              <button className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <FloatingParticles />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-green-600/5"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fadeInUp">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300 cursor-pointer group">
                <Sparkles className="w-4 h-4 animate-spin group-hover:animate-pulse" />
                <span>Revolutionizing Pharmacy Management</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="inline-block animate-fadeInUp" style={{animationDelay: '200ms'}}>Automate Your</span>{' '}
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent inline-block animate-fadeInUp animate-glow" style={{animationDelay: '400ms'}}>
                  Pharmacy
                </span>{' '}
                <span className="inline-block animate-fadeInUp" style={{animationDelay: '600ms'}}>Operations</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed animate-fadeInUp" style={{animationDelay: '800ms'}}>
                Transform your pharmacy with intelligent inventory management, digital prescriptions, 
                and automated patient care. Increase revenue, reduce waste, and improve patient outcomes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-fadeInUp" style={{animationDelay: '1000ms'}}>
                <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex items-center justify-center space-x-2 group relative overflow-hidden">
                  <span className="relative z-10">Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-blue-600 hover:text-blue-600 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group">
                  <span className="group-hover:animate-pulse">Watch Demo</span>
                </button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                {[
                  {number: "500+", label: "Pharmacies", delay: "1200ms"},
                  {number: "40%", label: "Waste Reduction", delay: "1400ms"},
                  {number: "24/7", label: "Support", delay: "1600ms"}
                ].map((stat, index) => (
                  <div key={index} className="text-center animate-fadeInUp hover:scale-110 transition-transform duration-300 cursor-pointer group" style={{animationDelay: stat.delay}}>
                    <div className="text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{stat.number}</div>
                    <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative animate-fadeInRight max-w-md mx-auto lg:mx-0">
              <div className="bg-gradient-to-br from-blue-600/20 to-green-600/20 backdrop-blur-xl border border-white/30 rounded-3xl p-6 transform rotate-3 hover:rotate-0 transition-all duration-700 hover:scale-105 hover:shadow-2xl group">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-200/30 to-green-200/30 rounded-full -translate-y-8 translate-x-8 opacity-50 group-hover:animate-bounce backdrop-blur-sm"></div>
                  
                  <div className="flex items-center justify-between relative z-10">
                    <h3 className="font-bold text-white drop-shadow-lg">Today's Overview</h3>
                    <div className="bg-green-500/20 backdrop-blur-md border border-green-300/30 text-green-100 px-3 py-1 rounded-full text-sm animate-pulse flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-ping shadow-lg"></div>
                      <span className="drop-shadow-sm">Live</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 relative z-10">
                    {[
                      {value: "₦2.4M", label: "Revenue", bg: "bg-blue-500/20 border-blue-300/30", text: "text-blue-100", delay: "0ms"},
                      {value: "156", label: "Orders", bg: "bg-green-500/20 border-green-300/30", text: "text-green-100", delay: "200ms"},
                      {value: "12", label: "Low Stock", bg: "bg-orange-500/20 border-orange-300/30", text: "text-orange-100", delay: "400ms"},
                      {value: "98%", label: "Satisfaction", bg: "bg-purple-500/20 border-purple-300/30", text: "text-purple-100", delay: "600ms"}
                    ].map((item, index) => (
                      <div key={index} className={`${item.bg} backdrop-blur-md border p-3 rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer group/item animate-fadeInUp hover:bg-white/10`} style={{animationDelay: item.delay}}>
                        <div className={`text-xl font-bold ${item.text} group-hover/item:scale-110 transition-transform duration-300 drop-shadow-lg`}>
                          {item.value}
                        </div>
                        <div className="text-xs text-white/80 drop-shadow-sm">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-green-50/50"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.features ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything Your Pharmacy Needs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive platform serves pharmacies, patients, and healthcare providers 
              with cutting-edge automation and seamless integration.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`bg-white/20 backdrop-blur-xl border border-white/30 p-6 rounded-2xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 group cursor-pointer hover:border-white/50 hover:bg-white/30 ${isVisible.features ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}
                style={{animationDelay: feature.delay}}
              >
                <div className="mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300 drop-shadow-sm">
                  {feature.title}
                </h3>
                <p className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300 drop-shadow-sm">
                  {feature.description}
                </p>
                <div className="mt-4 w-0 h-1 bg-gradient-to-r from-blue-600 to-green-600 group-hover:w-full transition-all duration-500 rounded-full shadow-lg"></div>
              </div>
            ))}
          </div>

          {/* Customer Segments */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Building2 className="w-12 h-12 text-blue-600" />,
                title: "For Pharmacies",
                bg: "from-blue-50 to-blue-100",
                items: ["Community & Hospital Pharmacies", "Inventory & Expiry Tracking", "Digital Storefront"],
                delay: "0ms"
              },
              {
                icon: <Heart className="w-12 h-12 text-green-600" />,
                title: "For Patients",
                bg: "from-green-50 to-green-100",
                items: ["Online Ordering & Delivery", "Medication Reminders", "Safe Prescriptions"],
                delay: "200ms"
              },
              {
                icon: <Stethoscope className="w-12 h-12 text-purple-600" />,
                title: "For Doctors",
                bg: "from-purple-50 to-purple-100",
                items: ["E-prescription Integration", "Real-time Pharmacy Network", "Patient Adherence Tracking"],
                delay: "400ms"
              }
            ].map((segment, index) => (
              <div 
                key={index}
                className={`bg-white/30 backdrop-blur-xl border border-white/40 p-8 rounded-2xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 group cursor-pointer hover:bg-white/40 ${isVisible.features ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}
                style={{animationDelay: segment.delay}}
              >
                <div className="mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {segment.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:scale-105 transition-transform duration-300">
                  {segment.title}
                </h3>
                <ul className="space-y-2 text-gray-700">
                  {segment.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center space-x-2 group-hover:translate-x-2 transition-transform duration-300" style={{transitionDelay: `${itemIndex * 100}ms`}}>
                      <CheckCircle className="w-5 h-5 text-green-600 animate-pulse" />
                      <span className="group-hover:text-gray-900 transition-colors duration-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.pricing ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your pharmacy. All plans include our core features 
              with 24/7 support and regular updates.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index} 
                className={`bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 group cursor-pointer relative overflow-hidden hover:bg-white/30 hover:border-white/50 ${tier.popular ? 'ring-4 ring-blue-400/50 scale-105 animate-glow shadow-2xl shadow-blue-500/20' : 'hover:scale-105'} ${isVisible.pricing ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}
                style={{animationDelay: tier.delay}}
              >
                {tier.popular && (
                  <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-2 rounded-full text-sm font-medium text-center mb-6 animate-pulse backdrop-blur-sm shadow-lg">
                    <Star className="w-4 h-4 inline mr-1" />
                    Most Popular
                  </div>
                )}
                
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-200/20 to-green-200/20 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700 backdrop-blur-sm"></div>
                
                <div className="text-center mb-8 relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300 drop-shadow-sm">
                    {tier.name}
                  </h3>
                  <p className="text-gray-700 mb-4 drop-shadow-sm">{tier.description}</p>
                  <div className="flex items-baseline justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 drop-shadow-sm">
                      {tier.price}
                    </span>
                    <span className="text-gray-600 ml-1 drop-shadow-sm">{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 relative z-10">
                  {tier.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-center space-x-3 group-hover:translate-x-2 transition-transform duration-300"
                      style={{transitionDelay: `${featureIndex * 100}ms`}}
                    >
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 animate-pulse" />
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300 drop-shadow-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 relative z-10 ${
                  tier.popular 
                    ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:shadow-2xl hover:from-green-600 hover:to-blue-600' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-600 hover:text-white'
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>

          <div className={`text-center mt-12 transition-all duration-1000 ${isVisible.pricing ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`} style={{animationDelay: '600ms'}}>
            <p className="text-gray-600 mb-4">Need a custom solution for your pharmacy chain?</p>
            <button className="text-blue-600 hover:text-blue-700 font-semibold hover:scale-105 transition-all duration-300 group">
              Contact our enterprise team 
              <ArrowRight className="w-4 h-4 inline ml-1 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 to-green-50/30"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.testimonials ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Healthcare Professionals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how pharmacies across Nigeria are transforming their operations 
              and improving patient care with PharmaFlow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className={`bg-white/20 backdrop-blur-xl border border-white/30 p-8 rounded-2xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 group cursor-pointer hover:border-white/50 hover:bg-white/30 relative overflow-hidden ${isVisible.testimonials ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}
                style={{animationDelay: testimonial.delay}}
              >
                <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <Star className="w-16 h-16 text-yellow-400" />
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed relative z-10 group-hover:text-gray-900 transition-colors duration-300 drop-shadow-sm">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-4 relative z-10">
                  <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 drop-shadow-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-sm group-hover:text-gray-800 transition-colors duration-300 drop-shadow-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-4xl font-bold text-white mb-4 animate-fadeInUp">
            Ready to Transform Your Pharmacy?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto animate-fadeInUp" style={{animationDelay: '200ms'}}>
            Join hundreds of pharmacies already using PharmaFlow to increase revenue, 
            reduce waste, and improve patient care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{animationDelay: '400ms'}}>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 group relative overflow-hidden">
              <span className="relative z-10">Start Free 30-Day Trial</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 group">
              <span className="group-hover:animate-pulse">Schedule Demo</span>
            </button>
          </div>

          <p className="text-blue-100 text-sm mt-6 animate-fadeInUp" style={{animationDelay: '600ms'}}>
            No credit card required • Setup in under 24 hours • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-600/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4 animate-fadeInUp">
              <div className="flex items-center space-x-2 group">
                <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <Pill className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">PharmaFlow</span>
              </div>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                Revolutionizing pharmacy operations with intelligent automation and patient care.
              </p>
            </div>

            {[
              {
                title: "Product",
                links: ["Features", "Pricing", "API", "Integrations"],
                delay: "200ms"
              },
              {
                title: "Company", 
                links: ["About", "Careers", "Contact", "Blog"],
                delay: "400ms"
              },
              {
                title: "Support",
                links: ["Help Center", "Documentation", "Status", "Privacy"],
                delay: "600ms"
              }
            ].map((section, index) => (
              <div key={index} className="animate-fadeInUp" style={{animationDelay: section.delay}}>
                <h4 className="font-semibold mb-4 text-white">{section.title}</h4>
                <ul className="space-y-2 text-gray-400">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center animate-fadeInUp" style={{animationDelay: '800ms'}}>
            <p className="text-gray-400">
              © 2025 PharmaFlow. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {["Terms", "Privacy", "Cookies"].map((item, index) => (
                <a key={index} href="#" className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-105">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(59, 130, 246, 0.8), 0 0 60px rgba(16, 185, 129, 0.3);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out forwards;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }

        .group:hover .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default PharmacyAutomationLanding;