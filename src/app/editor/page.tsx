"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";
import { createWebsite } from "@/app/actions";
import { slugify } from "@/lib/utils";

export default function Editor() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    category: "",
    services: "",
    phone: "",
    whatsapp: "",
    address: "",
    description: "",
    themeColor: "#3b82f6",
    templateId: "template1",
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Step 1: Generate Content with AI
      const aiResponse = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      const aiContent = await aiResponse.json();

      // Step 2: Save to Database
      const slug = slugify(formData.businessName);
      const website = await createWebsite({
        ...formData,
        slug,
        content: aiContent,
        isPublished: true, // Auto publish for now
      });

      router.push(`/dashboard`);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 pt-24 pb-12">
        <Card className="shadow-xl border-none">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="text-primary h-6 w-6" />
            </div>
            <CardTitle className="text-3xl font-outfit">Tell us about your business</CardTitle>
            <CardDescription>Our AI will generate a professional website based on your answers.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input 
                      id="businessName" 
                      name="businessName" 
                      placeholder="e.g. Blue Horizon Coffee" 
                      required 
                      value={formData.businessName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Business Category</Label>
                    <Input 
                      id="category" 
                      name="category" 
                      placeholder="e.g. Specialty Coffee Shop" 
                      required 
                      value={formData.category}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Business Description</Label>
                    <Textarea 
                      id="description" 
                      name="description" 
                      placeholder="Tell us what makes your business unique..." 
                      className="min-h-[100px]"
                      required 
                      value={formData.description}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-4">
                    <Label>Select Template</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div 
                        onClick={() => setFormData({...formData, templateId: 'template1'})}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${formData.templateId === 'template1' ? 'border-primary bg-primary/5' : 'border-transparent bg-secondary/50'}`}
                      >
                        <div className="aspect-video bg-white border rounded mb-2 overflow-hidden flex items-center justify-center text-[10px] text-slate-400">
                          Template 1 (Classic)
                        </div>
                        <p className="text-xs font-bold text-center">Classic Business</p>
                      </div>
                      <div 
                        onClick={() => setFormData({...formData, templateId: 'template2'})}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${formData.templateId === 'template2' ? 'border-primary bg-primary/5' : 'border-transparent bg-secondary/50'}`}
                      >
                        <div className="aspect-video bg-white border rounded mb-2 overflow-hidden flex items-center justify-center text-[10px] text-slate-400">
                          Template 2 (Modern)
                        </div>
                        <p className="text-xs font-bold text-center">Modern Dark</p>
                      </div>
                    </div>
                  </div>
                  <Button type="button" className="w-full gap-2" onClick={() => setStep(2)}>
                    Next Step <ArrowRight className="h-4 w-4" />
                  </Button>

                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" placeholder="+1 234 567 890" value={formData.phone} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="whatsapp">WhatsApp Number</Label>
                      <Input id="whatsapp" name="whatsapp" placeholder="+1 234 567 890" value={formData.whatsapp} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" name="address" placeholder="123 Business St, City" value={formData.address} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="services">Services (comma separated)</Label>
                    <Input 
                      id="services" 
                      name="services" 
                      placeholder="e.g. Coffee, Pastries, Catering" 
                      value={formData.services} 
                      onChange={handleChange} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="themeColor">Theme Color</Label>
                    <div className="flex gap-4 items-center">
                      <input 
                        type="color" 
                        id="themeColor" 
                        name="themeColor" 
                        className="h-10 w-20 rounded border cursor-pointer" 
                        value={formData.themeColor} 
                        onChange={handleChange} 
                      />
                      <span className="text-sm text-muted-foreground">{formData.themeColor}</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="button" variant="outline" className="flex-1 gap-2" onClick={() => setStep(1)}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button type="submit" className="flex-1 gap-2" disabled={loading}>
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                      Generate Website
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
