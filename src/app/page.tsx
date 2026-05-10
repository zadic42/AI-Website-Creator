import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Globe, Layout, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tight">
            Build Your Business Website <br />
            <span className="gradient-text">with AI in Seconds</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            The professional AI website builder for small businesses. Generate high-converting, 
            SEO-optimized websites automatically. No coding required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="px-8 text-lg font-semibold gap-2">
                Start Building Free <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 text-lg font-semibold">
              View Templates
            </Button>
          </div>
          
          <div className="mt-20 relative">
            <div className="rounded-2xl border bg-card/50 backdrop-blur shadow-2xl p-2 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                alt="Dashboard Preview" 
                className="rounded-xl w-full h-auto shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">Everything you need to grow</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our AI-powered platform takes care of everything from content generation to deployment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="h-10 w-10 text-yellow-500" />}
              title="AI Content Generation"
              description="Simply enter your business details and let our AI write professional copy, services, and SEO descriptions."
            />
            <FeatureCard 
              icon={<Layout className="h-10 w-10 text-primary" />}
              title="Modern Templates"
              description="Choose from a variety of premium, mobile-responsive templates designed for conversion."
            />
            <FeatureCard 
              icon={<Globe className="h-10 w-10 text-green-500" />}
              title="Instant Publishing"
              description="Launch your website in one click with a custom slug or connect your own domain."
            />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">Trusted by 10,000+ business owners</h2>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
            {/* Logos could go here */}
            <span className="text-2xl font-bold">TECHCO</span>
            <span className="text-2xl font-bold">SOFTLY</span>
            <span className="text-2xl font-bold">MODERN</span>
            <span className="text-2xl font-bold">GLOBAL</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <h2 className="text-4xl font-bold mb-6 relative z-10">Ready to launch your website?</h2>
            <p className="text-lg mb-10 opacity-90 relative z-10">
              Join thousands of businesses that have scaled with AIBuilder.
            </p>
            <Link href="/sign-up">
              <Button size="lg" variant="secondary" className="px-10 py-7 text-xl font-bold relative z-10">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground">
          <p>© 2026 AIBuilder. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-card border hover:shadow-xl transition-shadow">
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-3 font-outfit">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
