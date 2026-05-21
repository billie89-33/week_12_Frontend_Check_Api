import HeroBanner from '../../components/features/Home/HeroBanner'
import CategorySlider from '../../components/features/Home/CategorySlider'
import PromotionBanner from '../../components/features/Home/PromotionBanner'
import ProductGrid from '../../components/features/Home/ProductGrid'
import SidebarNews from '../../components/features/Home/SidebarNews'
import { useHomeLayout } from '../../components/features/Home/hooks/useHomeLayout'

export default function HomePage() {
  const { products, categories, isLoading } = useHomeLayout()

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-3xl bg-slate-950 p-8 text-center text-slate-100 shadow-xl shadow-slate-950/20">
          <p className="text-lg font-medium">Loading home content...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <HeroBanner />
      <CategorySlider categories={categories} />
      <PromotionBanner />
      <ProductGrid products={products} />
      <SidebarNews />
    </div>
  )
}
