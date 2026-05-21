import { useEffect, useState } from 'react'
import HeroBanner from '../../components/features/Home/HeroBanner'
import CategorySlider from '../../components/features/Home/CategorySlider'
import PromotionBanner from '../../components/features/Home/PromotionBanner'
import ProductGrid from '../../components/features/Home/ProductGrid'
import SidebarNews from '../../components/features/Home/SidebarNews'
import { fetchCategoriesApi } from '../../components/features/category/api/category.api'
import { fetchHomeProductsApi } from '../../components/features/Home/api/home.api'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchHomeProductsApi().then(setProducts)
    fetchCategoriesApi().then(setCategories)
  }, [])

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
