"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  const [activeSection, setActiveSection] = useState('accueil');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredBook, setHoveredBook] = useState<number | null>(null);

  // Couleurs principales
  const primaryColor = '#3B82F6'; // Bleu
  const secondaryColor = '#1E293B'; // Bleu foncé

  // Images du carrousel
  const carouselImages = [
    { 
      id: 1, 
      src: "/image/hero1.jpg",
      alt: "Lecture spirituelle",
      title: "Holistique Book",
      subtitle: "Éditeur Spirituel International"
    },
    { 
      id: 2, 
      src: "/image/hero2.jpg",
      alt: "Écriture inspirante",
      title: "Votre Voix Spirituelle",
      subtitle: "Publiée avec Excellence"
    },
    { 
      id: 3, 
      src: "/image/hero3.jpg",
      alt: "Publication de qualité",
      title: "Notre Mission",
      subtitle: "Transmettre la Sagesse par les Mots"
    }
  ];

  // Articles de blog
  const blogPosts = [
    {
      id: 1,
      title: "L'art du récit spirituel contemporain",
      excerpt: "Comment les auteurs modernes intègrent la spiritualité dans des récits accessibles.",
      date: "15 Mars 2024",
      category: "Spiritualité",
      image: "/image/blog1.jpg"
    },
    {
      id: 2,
      title: "Traduire l'ineffable",
      excerpt: "Les défis de la traduction d'ouvrages spirituels et comment préserver leur essence.",
      date: "28 Février 2024",
      category: "Édition",
      image: "/image/blog2.jpg"
    },
    {
      id: 3,
      title: "L'approche holistique",
      excerpt: "Notre méthodologie unique pour accompagner les auteurs dans la création d'œuvres.",
      date: "10 Février 2024",
      category: "Méthodologie",
      image: "/image/blog3.jpg"
    }
  ];

  // Services
  const services = [
    {
      title: "Accompagnement Éditorial",
      description: "Guidance experte pour structurer et enrichir votre message spirituel.",
      icon: "✍️"
    },
    {
      title: "Correction & Révision",
      description: "Révision minutieuse qui respecte l'authenticité de votre voix.",
      icon: "📝"
    },
    {
      title: "Design & Mise en Page",
      description: "Création visuelle qui reflète la profondeur de votre contenu.",
      icon: "🎨"
    },
    {
      title: "Distribution Internationale",
      description: "Réseau mondial pour diffuser votre ouvrage dans les librairies spécialisées.",
      icon: "🌐"
    }
  ];

  // Livres avec animations
  const books = [
    {
      id: 1,
      title: "L'Éveil Intérieur",
      author: "Marie Dubois",
      genre: "Spiritualité",
      description: "Un guide pratique pour la découverte de soi et l'expansion de la conscience.",
      rating: 4.8,
      image: "/image/livre1.jpg"
    },
    {
      id: 2,
      title: "Sagesses Éternelles",
      author: "Jean Lambert",
      genre: "Philosophie",
      description: "Les enseignements traditionnels réinterprétés pour la vie moderne.",
      rating: 4.9,
      image: "/image/livre2.jpg"
    },
    {
      id: 3,
      title: "Guérison Énergétique",
      author: "Sophie Martin",
      genre: "Santé holistique",
      description: "Techniques ancestrales de guérison adaptées au bien-être contemporain.",
      rating: 4.7,
      image: "/image/livre3.jpg"
    },
    {
      id: 4,
      title: "Méditation Moderne",
      author: "Thomas Leclair",
      genre: "Développement personnel",
      description: "Pratiques méditatives pour transformer votre vie et atteindre l'équilibre.",
      rating: 4.8,
      image: "/image/livre4.jpg"
    }
  ];

  // Animation pour le défilement fluide
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  // WhatsApp pour devis
  const openWhatsApp = () => {
    const phoneNumber = "+243996869245"; // Remplacez par votre numéro
    const message = "Bonjour, je souhaite obtenir un devis pour mon projet de publication spirituelle.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Carrousel automatique
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Navigation manuelle du carrousel
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Animation d'entrée pour les éléments
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans overflow-x-hidden">
      {/* Navigation fixe */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('accueil')}>
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-lg">HB</span>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Holistique Book</h1>
                <p className="text-xs text-slate-500">Éditeur Spirituel</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              {['accueil', 'services', 'livres', 'blog', 'apropos', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === section 
                      ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                      : 'text-slate-600 hover:text-blue-500'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
              <button 
                onClick={openWhatsApp}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
              >
                Devis WhatsApp
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Section Accueil avec Carrousel */}
      <section id="accueil" className="pt-20">
        <div className="relative h-[90vh] overflow-hidden">
          {carouselImages.map((image, index) => (
            <div
              key={image.id}
              className={`absolute inset-0 transition-all duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40 z-10" />
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
              <div className="relative z-20 h-full flex items-center">
                <div className="container mx-auto px-6">
                  <div className="max-w-2xl animate-on-scroll">
                    <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-white/90 text-sm">Édition Spirituelle d'Excellence</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                      {image.title}
                    </h1>
                    <p className="text-xl text-white/80 mb-10 font-light">
                      {image.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button 
                        onClick={() => scrollToSection('services')}
                        className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
                      >
                        Découvrir nos services
                      </button>
                      <button 
                        onClick={openWhatsApp}
                        className="px-8 py-4 bg-white/20 backdrop-blur-md text-white rounded-xl font-medium hover:bg-white/30 transition-all border border-white/30"
                      >
                        Parler de mon projet
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Indicateurs */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section Services */}
      <section id="services" className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
              Nos Services
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Un Accompagnement <span className="text-blue-600">Complet</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              De la conception à la distribution, nous vous accompagnons à chaque étape de votre projet.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="animate-on-scroll group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group-hover:-translate-y-2">
                  <div className="text-4xl mb-6">{service.icon}</div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4">{service.title}</h3>
                  <p className="text-slate-600 mb-6">{service.description}</p>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center group">
                    En savoir plus
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16 animate-on-scroll">
            <button 
              onClick={openWhatsApp}
              className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl inline-flex items-center group"
            >
              <span>Obtenir un devis personnalisé</span>
              <svg className="w-5 h-5 ml-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Section Livres avec Animations */}
      <section id="livres" className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
              Notre Catalogue
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Œuvres <span className="text-blue-600">Inspirantes</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Découvrez nos publications qui éclairent, élèvent et transforment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {books.map((book) => (
              <div 
                key={book.id}
                className="animate-on-scroll group"
                onMouseEnter={() => setHoveredBook(book.id)}
                onMouseLeave={() => setHoveredBook(null)}
              >
                <div className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                  hoveredBook === book.id ? 'transform -translate-y-4' : ''
                }`}>
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={book.image}
                      alt={book.title}
                      fill
                      className={`object-cover transition-transform duration-700 ${
                        hoveredBook === book.id ? 'scale-110' : ''
                      }`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-500 ${
                      hoveredBook === book.id ? 'opacity-80' : 'opacity-60'
                    }`} />
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
                        <span className="text-sm font-semibold text-slate-800">{book.rating}</span>
                        <svg className="w-4 h-4 text-yellow-500 ml-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                        {book.genre}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{book.title}</h3>
                    <p className="text-slate-600 text-sm mb-4">{book.author}</p>
                    <p className="text-slate-700 mb-6 line-clamp-2">{book.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-slate-800 font-medium">En librairie</span>
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center group">
                        Détails
                        <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16 animate-on-scroll">
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-10 py-4 bg-white hover:bg-slate-50 text-slate-800 rounded-xl font-medium transition-all border-2 border-slate-200 hover:border-blue-500 shadow-lg hover:shadow-xl"
            >
              Voir tout le catalogue
            </button>
          </div>
        </div>
      </section>

      {/* Section Blog */}
      <section id="blog" className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
              Ressources
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Blog <span className="text-blue-600">Éditorial</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Articles, conseils et réflexions sur l'édition spirituelle contemporaine.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div 
                key={post.id} 
                className="animate-on-scroll group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 mb-6">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-slate-500 text-sm">{post.date}</span>
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center group">
                        Lire l'article
                        <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section À Propos */}
      <section id="apropos" className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 animate-on-scroll">
              <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
                Notre Mission
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-8">
                Holistique Book : <span className="text-blue-600">Éditeur Spirituel</span>
              </h2>
              <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                Fondé sur les principes d'intégrité, d'authenticité et de service, Holistique Book accompagne les auteurs spirituels dans la concrétisation de leur vision. Nous préservons l'essence sacrée de chaque message tout en assurant une qualité éditoriale d'excellence.
              </p>
              
              <div className="space-y-6">
                {[
                  "Respect absolu de la vision originale",
                  "Accompagnement personnalisé à chaque étape",
                  "Collaboration avec des experts spirituels",
                  "Processus éditorial rigoureux et respectueux",
                  "Distribution internationale ciblée",
                  "Promotion adaptée aux communautés conscientes"
                ].map((item, index) => (
                  <div key={index} className="flex items-center group">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-200 transition-colors">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700 group-hover:text-slate-900 transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 animate-on-scroll">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="grid grid-cols-3 gap-8 text-center mb-12">
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                    <div className="text-slate-600">Années d'expertise</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">300+</div>
                    <div className="text-slate-600">Auteurs accompagnés</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">24</div>
                    <div className="text-slate-600">Pays de distribution</div>
                  </div>
                </div>
                
                <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl text-white">
                  <p className="text-lg font-medium mb-4">Publication Internationale</p>
                  <p className="text-white/90 text-sm">
                    Votre livre disponible dans les librairies spirituelles et généralistes du monde entier, ainsi qu'en format numérique sur toutes les plateformes majeures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
              Contact
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Parlons de votre <span className="text-blue-600">Projet</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Partagez votre vision avec nous. Notre équipe vous répond sous 48h.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-on-scroll">
            <div className="md:flex">
              <div className="md:w-2/5 bg-gradient-to-br from-slate-800 to-slate-900 p-8 text-white">
                <div className="flex items-center mb-10">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shadow-md">
                    <span className="text-blue-600 font-bold text-xl">HB</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Holistique Book</h3>
                    <p className="text-white/80">Éditeur Spirituel International</p>
                  </div>
                </div>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mr-4">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-white/90">contact@holistique-book.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mr-4">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">Adresse</p>
                      <p className="text-white/90">Immeuble130, AV.Kwango, C/Gombe 112 Kinshasa, Democratic Republic of the Congo</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/20">
                  <p className="font-medium mb-4">Contact rapide</p>
                  <button 
                    onClick={openWhatsApp}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    </svg>
                    WhatsApp
                  </button>
                </div>
              </div>
              
              <div className="md:w-3/5 p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">Formulaire de contact</h3>
                  <p className="text-slate-600">
                    Remplissez ce formulaire pour discuter de votre projet spirituel.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 mb-2 font-medium">Nom complet</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 mb-2 font-medium">Email</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-slate-700 mb-2 font-medium">Type de projet</label>
                    <select className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white">
                      <option value="">Sélectionnez votre projet</option>
                      <option value="Spiritualité">Spiritualité</option>
                      <option value="Développement personnel">Développement personnel</option>
                      <option value="Philosophie">Philosophie</option>
                      <option value="Guide pratique">Guide pratique</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-slate-700 mb-2 font-medium">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                      placeholder="Parlez-nous de votre projet..."
                    />
                  </div>
                  
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl">
                    Envoyer ma demande
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start mb-12">
            <div className="mb-10 lg:mb-0">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-bold text-xl">HB</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Holistique Book</h3>
                  <p className="text-slate-400">Éditeur Spirituel International</p>
                </div>
              </div>
              <p className="text-slate-400 max-w-md mb-8">
                Accompagnement éditorial d'excellence pour les auteurs spirituels, avec distribution mondiale et préservation de l'essence sacrée.
              </p>
              <div className="flex space-x-4">
                {['Facebook', 'Instagram', 'LinkedIn'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors">
                    <span className="sr-only">{social}</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h4 className="font-bold mb-4">Édition</h4>
                <ul className="space-y-3">
                  {['Services', 'Processus', 'Tarifs', 'Témoignages'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-white transition">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold mb-4">Ressources</h4>
                <ul className="space-y-3">
                  {['Blog', 'Guides auteurs', 'FAQ', 'Contact'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-white transition">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold mb-4">Légal</h4>
                <ul className="space-y-3">
                  {['Mentions légales', 'Politique de confidentialité', 'CGV', 'Cookies'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-white transition">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400">
              © {new Date().getFullYear()} Holistique Book. Tous droits réservés.
            </p>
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
        
        .animate-on-scroll {
          opacity: 0;
        }
        
        .animate-in {
          animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}