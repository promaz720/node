import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Briefcase, TrendingUp, Users, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import officeHero from "@assets/generated_images/modern_professional_office_background.png";
import diverseTeam from "@assets/generated_images/diverse_team_working_together.png";

export default function Home() {
  const categories = [
    { name: "Design", count: "120+ Jobs", icon: "🎨" },
    { name: "Development", count: "450+ Jobs", icon: "💻" },
    { name: "Marketing", count: "80+ Jobs", icon: "📈" },
    { name: "Sales", count: "210+ Jobs", icon: "🤝" },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#0a0a0a]">
        <div 
          className="absolute inset-0 z-0 opacity-40 grayscale-[0.2]"
          style={{ 
            backgroundImage: `url(${officeHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]" />
        
        <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-blue-400 uppercase bg-blue-400/10 border border-blue-400/20 rounded-full">
                Future of Work
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[1.1]">
                Find your <span className="text-blue-500">dream career</span> in the digital age
              </h1>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
                Connect with the world's most innovative companies. Browse thousands of curated job listings and take your next professional step today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/jobs">
                  <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">
                    Explore Jobs
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-xl text-white border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all">
                    Post a Resume
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 text-white/60">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-gray-800" />
                  ))}
                </div>
                <p className="text-sm font-medium">
                  <span className="text-white font-bold">10k+</span> professionals already joined
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Jobs", value: "15k+", icon: Briefcase },
              { label: "Companies", value: "8k+", icon: TrendingUp },
              { label: "Candidates", value: "1.2m+", icon: Users },
              { label: "Verified", value: "99%", icon: ShieldCheck },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center hover:bg-white/[0.07] transition-all"
              >
                <stat.icon className="w-8 h-8 text-blue-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8 leading-tight">
                  Intelligent search for <br />
                  <span className="text-blue-600">the modern worker</span>
                </h2>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                  Our advanced matching algorithm understands your skills, aspirations, and values to find the perfect fit. No more scrolling through endless irrelevant listings.
                </p>
                <ul className="space-y-6 mb-12">
                  {[
                    "AI-powered job recommendations",
                    "Direct communication with hiring managers",
                    "Real-time application status tracking",
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-lg font-medium text-gray-800">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <ArrowRight className="w-4 h-4 text-blue-600" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/jobs">
                  <Button variant="link" className="text-blue-600 text-lg font-bold p-0 group">
                    Start Searching <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </motion.div>
            </div>
            <div className="lg:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-600/20 border-8 border-white"
              >
                <img src={diverseTeam} alt="Modern office collaboration" className="w-full" />
              </motion.div>
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-display font-bold mb-6">Popular Categories</h2>
            <p className="text-lg text-gray-600">Explore jobs across different industries and find your specialty.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all group"
              >
                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{cat.name}</h3>
                <p className="text-blue-600 font-medium">{cat.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="relative rounded-[4rem] bg-blue-600 overflow-hidden py-24 px-8 md:px-24 text-center">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
                 style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
                Ready to take the <br />next step?
              </h2>
              <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
                Join thousands of others who found their professional homes through our platform. Create your profile today.
              </p>
              <Link href="/register">
                <Button size="lg" variant="secondary" className="h-16 px-12 text-xl font-bold rounded-2xl bg-white text-blue-600 hover:bg-gray-100 shadow-2xl transition-all">
                  Get Started Free
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
