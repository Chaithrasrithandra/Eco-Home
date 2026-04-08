import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CategoryCard } from "@/components/category/CategoryCard";
import { useListCategories } from "@workspace/api-client-react";
import catHomeImg from "@/assets/images/cat-home.png";
import catKitchenImg from "@/assets/images/cat-kitchen.png";
import catBathImg from "@/assets/images/cat-bath.png";

export default function Categories() {
  const { data: categoriesData, isLoading } = useListCategories();

  // Map category slugs to imported images as fallback
  const categoryImages: Record<string, string> = {
    'home-living': catHomeImg,
    'kitchen-dining': catKitchenImg,
    'bath-body': catBathImg,
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight">Collections</h1>
            <p className="text-muted-foreground text-lg md:text-xl">
              Explore our thoughtfully curated collections. Every item is vetted for its environmental impact, ethical origins, and enduring quality.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/5] bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoriesData?.categories.map((category, i) => (
                <div key={category.id} className="group relative">
                  <CategoryCard 
                    category={{
                      ...category,
                      imageUrl: category.imageUrl || categoryImages[category.slug]
                    }} 
                    className="animate-in fade-in slide-in-from-bottom-8 duration-700"
                    style={{ animationDelay: `${i * 150}ms`, animationFillMode: "both" }}
                  />
                  <div className="mt-4 text-center">
                    <p className="text-sm text-muted-foreground font-medium">{category.productCount} Products</p>
                    <p className="mt-2 text-sm px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-foreground/80">
                      {category.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
