import { CheckCircle, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TemplateProps {
  site: any;
}

export default function Template2({ site }: TemplateProps) {
  const primaryColor = site.themeColor || "#10b981"; // Emerald default

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100">
      {/* Modern Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg rotate-12" style={{ backgroundColor: primaryColor }} />
            {site.businessName}
          </div>
          <div className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest text-slate-500">
            <a href="#services" className="hover:text-slate-900 transition-colors">Services</a>
            <a href="#about" className="hover:text-slate-900 transition-colors">Story</a>
            <a href="#testimonials" className="hover:text-slate-900 transition-colors">Reviews</a>
          </div>
          <Button style={{ backgroundColor: primaryColor }} className="rounded-none px-8 font-bold">
            GET STARTED
          </Button>
        </div>
      </nav>

      {/* Hero with Split Layout */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative z-10">
            <span className="inline-block py-1 px-4 rounded-full text-xs font-bold mb-6" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>
              {site.category.toUpperCase()}
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1]">
              {site.content.heroTitle}
            </h1>
            <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-xl">
              {site.content.heroSubtitle}
            </p>
            <div className="flex gap-4">
              <Button size="lg" style={{ backgroundColor: primaryColor }} className="px-8 h-14 rounded-none text-lg font-bold">
                {site.content.cta}
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 -z-10" style={{ backgroundColor: primaryColor }} />
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
              className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              alt="Hero"
            />
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section id="services" className="py-32 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Expert Services</h2>
            <div className="h-2 w-24" style={{ backgroundColor: primaryColor }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-slate-800 border border-slate-800">
            {site.content.services.map((service: any, i: number) => (
              <div key={i} className="p-12 bg-slate-900 hover:bg-slate-800 transition-colors">
                <span className="text-4xl font-black opacity-10 mb-6 block">0{i + 1}</span>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">{service.description}</p>
                <ArrowRight className="h-6 w-6" style={{ color: primaryColor }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-slate-300" /> Our Story <div className="h-px w-12 bg-slate-300" />
          </h2>
          <p className="text-2xl md:text-4xl font-medium leading-snug italic text-slate-700">
            "{site.content.aboutSection}"
          </p>
        </div>
      </section>

      {/* Testimonials - Grid Style */}
      <section id="testimonials" className="py-32 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {site.content.testimonials.map((t: any, i: number) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-slate-200" />
                <div>
                  <div className="flex gap-1 mb-2">
                    {[1,2,3,4,5].map(s => <Star key={s} className="h-3 w-3 fill-yellow-500 text-yellow-500" />)}
                  </div>
                  <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                    {t.feedback}
                  </p>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-white border-t">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-3xl font-black">{site.businessName}</div>
          <div className="text-slate-400 text-sm">
            {site.address} • {site.phone}
          </div>
          <div className="flex gap-6">
             <Button variant="ghost" size="icon">IG</Button>
             <Button variant="ghost" size="icon">FB</Button>
             <Button variant="ghost" size="icon">LI</Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
