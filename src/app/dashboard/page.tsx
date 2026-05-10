import { getUserWebsites } from "@/app/actions";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Plus, Globe, Edit, Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import DeleteButton from "@/components/DeleteButton";


export default async function Dashboard() {
  const websites = await getUserWebsites();

  return (
    <div className="min-h-screen bg-secondary/20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold font-outfit">My Websites</h1>
            <p className="text-muted-foreground">Manage and edit your AI-generated websites</p>
          </div>
          <Link href="/editor">
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Create New Site
            </Button>
          </Link>
        </div>

        {websites.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-3xl border shadow-sm">
            <Globe className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h2 className="text-xl font-semibold mb-2">No websites yet</h2>
            <p className="text-muted-foreground mb-6">Create your first professional website in seconds with AI.</p>
            <Link href="/editor">
              <Button>Get Started</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((site: any) => (
              <Card key={site._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div 
                  className="h-32 bg-primary/10 flex items-center justify-center border-b"
                  style={{ backgroundColor: `${site.themeColor}20` }}
                >
                  <Globe className="h-10 w-10 opacity-20" style={{ color: site.themeColor }} />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="font-outfit">{site.businessName}</CardTitle>
                      <CardDescription>{site.category}</CardDescription>
                    </div>
                    <DeleteButton id={site._id.toString()} />
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {site.content?.heroSubtitle || "AI-generated professional website."}
                  </p>
                </CardContent>
                <CardFooter className="flex justify-between gap-2 border-t pt-4">
                  <Link href={`/editor/${site._id}`} className="flex-1">
                    <Button variant="outline" className="w-full gap-2 text-xs h-8">
                      <Edit className="h-3 w-3" /> Edit
                    </Button>
                  </Link>
                  <Link href={`/site/${site.slug}`} target="_blank" className="flex-1">
                    <Button variant="outline" className="w-full gap-2 text-xs h-8">
                      <ExternalLink className="h-3 w-3" /> Visit
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
