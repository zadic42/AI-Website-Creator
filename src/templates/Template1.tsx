import { IWebsite } from "@/models/Website";
import { Button } from "@/components/ui/button";
import { CheckCircle, Mail, Phone, MapPin } from "lucide-react";

interface TemplateProps {
  site: any; // Using any for simplicity in the template but should match IWebsite
}

export default function Template1({ site }: TemplateProps) {
  const primaryColor = site.themeColor || "#3b82f6";

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Header */}
      <nav className="py-6 px-4 md:px-12 flex justify-between items-center border-b">
        <div className="text-2xl font-bold" style={{ color: primaryColor }}>
          {site.businessName}
        </div>
        <div className="hidden md:flex gap-8 font-medium">
          <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
          <a href="#services" className="hover:opacity-70 transition-opacity">Services</a>
          <a href="#testimonials" className="hover:opacity-70 transition-opacity">Testimonials</a>
          <a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a>
        </div>
        <Button style={{ backgroundColor: primaryColor }} className="text-white">
          {site.content.cta}
        </Button>
      </nav>

      {/* Hero */}
      <section className="py-24 px-4 md:px-12 text-center bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            {site.content.heroTitle}
          </h1>
          <p className="text-xl text-slate-600 mb-10">
            {site.content.heroSubtitle}
          </p>
          <Button size="lg" style={{ backgroundColor: primaryColor }} className="px-10 py-6 text-lg rounded-full">
            {site.content.cta}
          </Button>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {site.content.services.map((service: any, i: number) => (
              <div key={i} className="p-8 rounded-2xl border hover:shadow-xl transition-all group">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-4 md:px-12 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">About Us</h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              {site.content.aboutSection}
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-white/10"><CheckCircle className="h-5 w-5" style={{ color: primaryColor }} /></div>
                <span>Professional and reliable service</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-white/10"><CheckCircle className="h-5 w-5" style={{ color: primaryColor }} /></div>
                <span>Experienced team of experts</span>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px]">
             <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop" alt="About" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {site.content.testimonials.map((t: any, i: number) => (
              <div key={i} className="p-10 rounded-3xl bg-slate-50 border relative">
                <p className="text-lg italic text-slate-700 mb-8">"{t.feedback}"</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-4 md:px-12 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Get In Touch</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
            Ready to get started or have questions? Contact us today!
          </p>
          <div className="flex flex-wrap justify-center gap-12">
            {site.phone && (
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6" style={{ color: primaryColor }} />
                <span className="text-lg font-medium">{site.phone}</span>
              </div>
            )}
            {site.whatsapp && (
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6" style={{ color: primaryColor }} />
                <span className="text-lg font-medium">WhatsApp: {site.whatsapp}</span>
              </div>
            )}
            {site.address && (
              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6" style={{ color: primaryColor }} />
                <span className="text-lg font-medium">{site.address}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 md:px-12 border-t text-center text-slate-500">
        <p>© 2026 {site.businessName}. All rights reserved.</p>
        <p className="mt-2 text-xs">Powered by AIBuilder</p>
      </footer>
    </div>
  );
}
