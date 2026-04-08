import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="space-y-4 lg:col-span-1">
            <Link href="/">
              <span className="font-serif text-3xl font-medium tracking-tighter">
                Verdant.
              </span>
            </Link>
            <p className="text-muted/80 text-sm max-w-xs leading-relaxed">
              Curated sustainable home goods for mindful living. We believe what you bring into your home matters.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4">Shop</h4>
            <ul className="space-y-3 text-sm text-muted/80">
              <li><Link href="/products" className="hover:text-background transition-colors">All Products</Link></li>
              <li><Link href="/categories" className="hover:text-background transition-colors">Categories</Link></li>
              <li><Link href="/products?featured=true" className="hover:text-background transition-colors">Featured</Link></li>
              <li><Link href="/products?category=home-and-living" className="hover:text-background transition-colors">Home & Living</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4">About</h4>
            <ul className="space-y-3 text-sm text-muted/80">
              <li><Link href="#" className="hover:text-background transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-background transition-colors">Sustainability Standards</Link></li>
              <li><Link href="#" className="hover:text-background transition-colors">Impact Report</Link></li>
              <li><Link href="#" className="hover:text-background transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4">Newsletter</h4>
            <p className="text-sm text-muted/80 mb-4">Subscribe for slow living tips, new arrivals, and exclusive access.</p>
            <form className="flex border-b border-muted/30 pb-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted/50 text-background"
                required
              />
              <button type="submit" className="text-sm font-medium uppercase tracking-widest text-muted hover:text-background transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-muted/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted/60">
          <p>© {new Date().getFullYear()} Verdant. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-background transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-background transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
