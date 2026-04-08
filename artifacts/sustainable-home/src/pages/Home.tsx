import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { CategoryCard } from "@/components/category/CategoryCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useGetFeaturedCollection, useGetStoreStats, useListCategories } from "@workspace/api-client-react";
import { ArrowRight, Leaf, Recycle, Globe2 } from "lucide-react";
import heroImg from "@/assets/images/hero.png";
import catHomeImg from "@/assets/images/cat-home.png";
import catKitchenImg from "@/assets/images/cat-kitchen.png";
import catBathImg from "@/assets/images/cat-bath.png";

export default function Home() {
  const { data: featuredCollection, isLoading: isLoadingFeatured } = useGetFeaturedCollection();
  const { data: storeStats, isLoading: isLoadingStats } = useGetStoreStats();
  const { data: categoriesData, isLoading: isLoadingCategories } = useListCategories();

  // Map category slugs to imported images as fallback
  const categoryImages: Record<string, string> = {
    'home-living': catHomeImg,
    'kitchen-dining': catKitchenImg,
    'bath-body': catBathImg,
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[600px] flex items-end pb-24 lg:pb-32 pt-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImg} 
              alt="Sustainable home interior" 
              className="object-cover w-full h-full"
              loading="eager"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
          
          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="max-w-2xl space-y-6 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
              <span className="uppercase tracking-widest text-sm font-medium opacity-90">Curated Home Goods</span>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">
                Mindful living, <br />
                beautifully crafted.
              </h1>
              <p className="text-lg md:text-xl text-white/80 font-light max-w-xl leading-relaxed">
                Discover sustainable, ethically made pieces that bring warmth to your space and peace to your conscience.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-white text-foreground hover:bg-white/90 rounded-full px-8">
                  <Link href="/products">Shop the Collection</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-white border-white/40 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full px-8">
                  <Link href="/about">Our Philosophy</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Collection */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
              <div className="max-w-xl space-y-4">
                <h2 className="text-3xl md:text-4xl font-serif tracking-tight">
                  {isLoadingFeatured ? "Loading collection..." : featuredCollection?.title || "Curated Arrivals"}
                </h2>
                <p className="text-muted-foreground text-lg">
                  {isLoadingFeatured ? "..." : featuredCollection?.description || "Thoughtfully designed items crafted from natural materials, built to last a lifetime."}
                </p>
              </div>
              <Link href="/products?featured=true" className="group flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-primary hover:text-primary/80 transition-colors">
                View all <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
              {isLoadingFeatured ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="space-y-4 animate-pulse">
                    <div className="aspect-[3/4] bg-muted rounded-md" />
                    <div className="h-4 bg-muted rounded w-2/3" />
                    <div className="h-4 bg-muted rounded w-1/4" />
                  </div>
                ))
              ) : (
                featuredCollection?.products.map((product, i) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    priority={i < 4}
                    className="animate-in fade-in slide-in-from-bottom-8 duration-700"
                    style={{ animationDelay: `${i * 150}ms`, animationFillMode: "both" }}
                  />
                ))
              )}
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-serif tracking-tight">Our Collective Impact</h2>
              <p className="text-primary-foreground/80 text-lg">Every purchase contributes to a healthier planet. Here is what we've achieved together.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 divide-y sm:divide-y-0 sm:divide-x divide-primary-foreground/20">
              <div className="flex flex-col items-center text-center px-4 pt-8 sm:pt-0">
                <Leaf className="w-8 h-8 mb-4 opacity-80" />
                <span className="text-5xl md:text-6xl font-serif font-medium mb-2">
                  {isLoadingStats ? "..." : storeStats?.co2SavedKg.toLocaleString() || "0"}
                </span>
                <span className="text-sm uppercase tracking-wider opacity-80">Kg of CO₂ Saved</span>
              </div>
              <div className="flex flex-col items-center text-center px-4 pt-8 sm:pt-0">
                <Recycle className="w-8 h-8 mb-4 opacity-80" />
                <span className="text-5xl md:text-6xl font-serif font-medium mb-2">
                  {isLoadingStats ? "..." : `${storeStats?.plasticFreePct}%` || "0%"}
                </span>
                <span className="text-sm uppercase tracking-wider opacity-80">Plastic-Free Products</span>
              </div>
              <div className="flex flex-col items-center text-center px-4 pt-8 sm:pt-0">
                <Globe2 className="w-8 h-8 mb-4 opacity-80" />
                <span className="text-5xl md:text-6xl font-serif font-medium mb-2">
                  {isLoadingStats ? "..." : storeStats?.countriesRepresented || "0"}
                </span>
                <span className="text-sm uppercase tracking-wider opacity-80">Countries Represented</span>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-24 md:py-32 bg-card">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-serif tracking-tight">Shop by Category</h2>
              <p className="text-muted-foreground text-lg">Thoughtfully curated collections for every room in your home.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {isLoadingCategories ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="aspect-[4/5] bg-muted animate-pulse rounded-lg" />
                ))
              ) : (
                categoriesData?.categories.slice(0, 3).map((category, i) => (
                  <CategoryCard 
                    key={category.id} 
                    category={{
                      ...category,
                      imageUrl: category.imageUrl || categoryImages[category.slug]
                    }} 
                    className="animate-in fade-in slide-in-from-bottom-8 duration-700"
                    style={{ animationDelay: `${i * 200}ms`, animationFillMode: "both" }}
                  />
                ))
              )}
            </div>
          </div>
        </section>

        {/* Story / Manifesto */}
        <section className="py-24 md:py-32 bg-background border-t border-border/50">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center space-y-8">
            <h2 className="text-2xl md:text-4xl font-serif leading-relaxed text-foreground">
              "We believe that a home should be a sanctuary—not just for those who live in it, but for the planet it sits upon. Every material we source, every maker we partner with, is chosen with intention."
            </h2>
            <div className="pt-8 flex flex-col items-center gap-4">
              <span className="w-12 h-[1px] bg-primary/40 block"></span>
              <span className="text-sm uppercase tracking-widest text-muted-foreground font-medium">The Verdant Promise</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
