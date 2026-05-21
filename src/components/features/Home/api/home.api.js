const homeProducts = [
  {
    id: 'shoe-01',
    name: 'Aero Runner XR',
    originalPrice: 299,
    price: 219,
    discount: 27,
    imageUrl: 'https://images.unsplash.com/photo-1519741497560-0dc0b1c21d6f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'shoe-02',
    name: 'Nimbus Street Pro',
    originalPrice: 259,
    price: 189,
    discount: 27,
    imageUrl: 'https://images.unsplash.com/photo-1528701800489-20b2ce8af06a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'shoe-03',
    name: 'Lunar Glide Elite',
    originalPrice: 279,
    price: 199,
    discount: 29,
    imageUrl: 'https://images.unsplash.com/photo-1515548212794-7a36b74a4b39?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'shoe-04',
    name: 'Momentum Edge',
    originalPrice: 249,
    price: 179,
    discount: 28,
    imageUrl: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'shoe-05',
    name: 'Velocity Core',
    originalPrice: 269,
    price: 209,
    discount: 22,
    imageUrl: 'https://images.unsplash.com/photo-1528701800489-20b2ce8af06a?auto=format&fit=crop&w=800&q=80',
  },
]

export async function fetchHomeProductsApi() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(homeProducts), 250)
  })
}
