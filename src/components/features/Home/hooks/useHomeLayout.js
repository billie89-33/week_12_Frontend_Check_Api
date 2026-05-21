import { useEffect, useState } from 'react'
import { fetchCategoriesApi } from '../../category/api/category.api'
import { fetchHomeProductsApi } from '../api/home.api'

export function useHomeLayout() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    Promise.all([fetchHomeProductsApi(), fetchCategoriesApi()])
      .then(([productResult, categoryResult]) => {
        if (!mounted) return
        setProducts(productResult)
        setCategories(categoryResult)
      })
      .finally(() => {
        if (mounted) {
          setIsLoading(false)
        }
      })

    return () => {
      mounted = false
    }
  }, [])

  return {
    products,
    categories,
    isLoading,
  }
}
