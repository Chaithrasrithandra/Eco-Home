import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { useGetProduct, useListProducts } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Leaf, Truck, Info, AlertCircle, MapPin, Wind } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function ProductDetail() {
  const params = useParams();
  const id = Number(params.id);
  
  const { data: product, isLoading, error } = useGetProduct(id);
  
  const { data: relatedData } = useListProducts({
    category: product?.categorySlug,
    limit: 4
  }, {
    query: {
      enabled: !!product?.categorySlug,
      queryKey: ["related-products", product?.categorySlug]
    }
  });

  const relatedProducts = relatedData?.products.filter(p => p.id !== id).slice(0, 4) || [];

  if (isLoading) {
    return (
      <div className="min-h-[100dvh] flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 pt-32 pb-24 container mx-auto px-4 animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <div className="aspect-[3/4] bg-muted rounded-lg" />
            <div className="space-y-6 pt-4">
              <div className="h-4 w-32 bg-muted rounded" />
              <div className="h-10 w-3/4 bg-muted rounded" />
              <div className="h-6 w-24 bg-muted rounded" />
              <div className="h-32 w-full bg-muted rounded mt-8" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[100dvh] flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-24 text-center px-4">
          <AlertCircle className="w-12 h-12 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-serif mb-2">Product not found</h1>
          <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Button asChild>
            <Link href="/products">Back to Shop</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumbs */}
        <div className="border-b border-border/50">
          <div className="container mx-auto px-4 md:px-6 py-4">
            <div className="flex items-center text-sm text-muted-foreground gap-2">
              <Link href="/" className="hover:text-foreground">Home</Link>
              <span>/</span>
              <Link href="/products" className="hover:text-foreground">Shop</Link>
              <span>/</span>
              <Link href={`/products?category=${product.categorySlug}`} className="hover:text-foreground">{product.categoryName}</Link>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Images */}
            <div className="space-y-4 sticky top-24 self-start">
              <AspectRatio ratio={3/4} className="bg-muted rounded-xl overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="object-cover w-full h-full"
                />
              </AspectRatio>
            </div>

            {/* Product Info */}
            <div className="flex flex-col pt-2 md:pt-10">
              {product.featured && (
                <span className="text-xs font-medium uppercase tracking-widest text-primary mb-4">Featured Collection</span>
              )}
              
              <h1 className="text-4xl md:text-5xl font-serif tracking-tight mb-4">{product.name}</h1>
              <p className="text-2xl font-medium mb-8">${product.price.toFixed(2)}</p>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="space-y-6 mb-10">
                <Button 
                  size="lg" 
                  className="w-full h-14 text-base rounded-md" 
                  disabled={!product.inStock}
                >
                  {product.inStock ? "Add to Cart" : "Sold Out"}
                </Button>
                
                <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground pt-2">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    <span>Carbon neutral shipping</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Leaf className="w-4 h-4" />
                    <span>Ethically sourced</span>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Sustainability Highlights */}
              <div className="space-y-6 mb-8">
                <h3 className="font-serif text-xl">Sustainability Impact</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.origin && (
                    <div className="bg-card p-4 rounded-lg border border-border/50 flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Origin</p>
                        <p className="text-sm text-muted-foreground">{product.origin}</p>
                      </div>
                    </div>
                  )}
                  
                  {product.carbonFootprint && (
                    <div className="bg-card p-4 rounded-lg border border-border/50 flex items-start gap-3">
                      <Wind className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Carbon Footprint</p>
                        <p className="text-sm text-muted-foreground">{product.carbonFootprint}</p>
                      </div>
                    </div>
                  )}
                </div>

                {product.certifications && product.certifications.length > 0 && (
                  <div className="mt-6">
                    <p className="text-sm font-medium mb-3">Certifications</p>
                    <div className="flex flex-wrap gap-2">
                      {product.certifications.map((cert) => (
                        <span key={cert} className="inline-flex items-center px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {product.sustainabilityTags && product.sustainabilityTags.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-3">Eco Attributes</p>
                    <div className="flex flex-wrap gap-2">
                      {product.sustainabilityTags.map((tag) => (
                        <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Separator className="my-8" />

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="materials">
                  <AccordionTrigger className="text-base font-serif hover:no-underline">Materials & Care</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Crafted from 100% natural, biodegradable materials. To ensure longevity, we recommend gentle hand washing or spot cleaning. Avoid harsh chemicals and prolonged direct sunlight to preserve the natural finish.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="shipping">
                  <AccordionTrigger className="text-base font-serif hover:no-underline">Shipping & Returns</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    We offset 100% of carbon emissions from shipping. All packaging is completely plastic-free, recyclable, or compostable. If you are not entirely satisfied, we accept returns within 30 days of purchase.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-24 bg-card border-t border-border/50">
            <div className="container mx-auto px-4 md:px-6">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-serif tracking-tight">You might also like</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
