import { AdminProductForm } from "@/components/admin-product-form";
import { PageHero } from "@/components/page-hero";
import { api } from "@/lib/api";

export default async function AdminProductsPage() {
  const products = await api.getProducts();

  return (
    <>
      <PageHero kicker="Admin" title="Manage products" description="Basic admin entry point for product CRUD and future inventory tooling." />
      <section className="container-shell grid gap-8 pb-14 md:grid-cols-[1fr_1fr]">
        <div className="glass-card rounded-[32px] p-6">
          <h2 className="mb-4 text-2xl font-semibold">Add new product</h2>
          <AdminProductForm />
        </div>
        <div className="glass-card rounded-[32px] p-6">
          <h2 className="mb-4 text-2xl font-semibold">Current catalog</h2>
          <div className="space-y-3">
            {products.map((product) => (
              <div key={product.slug} className="rounded-2xl border border-black/10 p-4">
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-[var(--muted)]">{product.slug}</p>
                <p className="text-sm text-[var(--muted)]">Inventory: {product.inventory ?? 100}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
