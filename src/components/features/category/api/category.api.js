const categories = [
  { id: 'electronics', name: 'Electronics', icon: '🔌', description: 'Gadgets and smart devices' },
  { id: 'beauty', name: 'Beauty', icon: '💄', description: 'Wellness and skincare' },
  { id: 'watches', name: 'Smart Watches', icon: '⌚', description: 'Wearables with style' },
  { id: 'decor', name: 'Decor', icon: '🛋️', description: 'Modern home essentials' },
  { id: 'appliances', name: 'Appliances', icon: '⚡', description: 'Kitchen and home tools' },
  { id: 'toys', name: 'Toys', icon: '🧸', description: 'Family-friendly favorites' },
]

export async function fetchCategoriesApi() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(categories), 250)
  })
}
