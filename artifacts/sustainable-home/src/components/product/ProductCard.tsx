import { Link } from "wouter";
import { Product } from "@workspace/api-client-react/src/generated/api.schemas";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

export function ProductCard({ product, className, priority = false }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className={cn("group flex flex-col gap-4", className)}>
      <div className="relative overflow-hidden rounded-md bg-muted/30">
        <AspectRatio ratio={3/4}>
          <img
            src={product.imageUrl}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </AspectRatio>
        {product.sustainabilityTags && product.sustainabilityTags.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            <span className="bg-background/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-foreground rounded-sm">
              {product.sustainabilityTags[0]}
            </span>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-foreground text-background px-4 py-1.5 text-xs font-medium uppercase tracking-widest rounded-sm">
              Sold Out
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-medium text-foreground leading-tight group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <span className="text-foreground font-medium whitespace-nowrap">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{product.categoryName}</p>
      </div>
    </Link>
  );
}
