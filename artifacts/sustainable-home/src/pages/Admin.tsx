import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useCreateProduct, useListCategories, getListProductsQueryKey } from "@workspace/api-client-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function Admin() {
  const { data: categoriesData } = useListCategories();
  const createProduct = useCreateProduct();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    imageUrl: "https://images.unsplash.com/photo-1616627781431-23b776aad6b2?q=80&w=800&auto=format&fit=crop",
    categoryId: "",
    sustainabilityTags: "organic,plastic-free",
    certifications: "Fair Trade",
    featured: false,
    inStock: true,
    carbonFootprint: "2.5kg CO2e",
    origin: "Portland, OR"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.slug || !formData.categoryId || !formData.price) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    createProduct.mutate({
      data: {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        price: Number(formData.price),
        imageUrl: formData.imageUrl,
        categoryId: Number(formData.categoryId),
        sustainabilityTags: formData.sustainabilityTags.split(",").map(t => t.trim()).filter(Boolean),
        certifications: formData.certifications.split(",").map(t => t.trim()).filter(Boolean),
        featured: formData.featured,
        inStock: formData.inStock,
        carbonFootprint: formData.carbonFootprint,
        origin: formData.origin
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Product created",
          description: "The product has been successfully added to the catalog."
        });
        queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        setFormData({
          ...formData,
          name: "",
          slug: "",
          description: "",
          price: "",
        });
      },
      onError: (err: any) => {
        toast({
          title: "Error",
          description: err?.message || "Failed to create product.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div className="mb-10">
            <h1 className="text-3xl font-serif tracking-tight mb-2">Vendor Portal</h1>
            <p className="text-muted-foreground">Submit a new sustainable product to the Verdant catalog.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card p-6 md:p-8 rounded-xl border border-border/50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Product Name *</label>
                <Input 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')})} 
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Slug *</label>
                <Input 
                  value={formData.slug} 
                  onChange={e => setFormData({...formData, slug: e.target.value})} 
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description *</label>
              <Textarea 
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})} 
                className="min-h-[100px]"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Price ($) *</label>
                <Input 
                  type="number" 
                  step="0.01" 
                  value={formData.price} 
                  onChange={e => setFormData({...formData, price: e.target.value})} 
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Category *</label>
                <Select value={formData.categoryId} onValueChange={v => setFormData({...formData, categoryId: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categoriesData?.categories.map(c => (
                      <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Image URL *</label>
              <Input 
                value={formData.imageUrl} 
                onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Sustainability Tags (comma separated)</label>
                <Input 
                  value={formData.sustainabilityTags} 
                  onChange={e => setFormData({...formData, sustainabilityTags: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Certifications (comma separated)</label>
                <Input 
                  value={formData.certifications} 
                  onChange={e => setFormData({...formData, certifications: e.target.value})} 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Carbon Footprint</label>
                <Input 
                  value={formData.carbonFootprint} 
                  onChange={e => setFormData({...formData, carbonFootprint: e.target.value})} 
                  placeholder="e.g. 2.5kg CO2e"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Origin</label>
                <Input 
                  value={formData.origin} 
                  onChange={e => setFormData({...formData, origin: e.target.value})} 
                  placeholder="e.g. Portland, OR"
                />
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="featured" 
                  checked={formData.featured} 
                  onCheckedChange={(c) => setFormData({...formData, featured: !!c})} 
                />
                <label htmlFor="featured" className="text-sm font-medium">Featured</label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="inStock" 
                  checked={formData.inStock} 
                  onCheckedChange={(c) => setFormData({...formData, inStock: !!c})} 
                />
                <label htmlFor="inStock" className="text-sm font-medium">In Stock</label>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={createProduct.isPending}>
              {createProduct.isPending ? "Creating..." : "Submit Product"}
            </Button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
