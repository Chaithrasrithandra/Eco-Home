import { Link } from "wouter";
import { Category } from "@workspace/api-client-react/src/generated/api.schemas";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: Category;
  className?: string;
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link href={`/products?category=${category.slug}`} className={cn("group block relative overflow-hidden rounded-lg", className)}>
      <AspectRatio ratio={4/5} className="bg-muted/20">
        <img
          src={category.imageUrl || "https://images.unsplash.com/photo-1616627781431-23b776aad6b2?q=80&w=800&auto=format&fit=crop"}
          alt={category.name}
          loading="lazy"
          className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
      </AspectRatio>
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col gap-2 transform transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
        <h3 className="text-white font-serif text-2xl md:text-3xl tracking-tight">
          {category.name}
        </h3>
        <p className="text-white/80 text-sm font-medium tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          Explore Collection &rarr;
        </p>
      </div>
    </Link>
  );
}
