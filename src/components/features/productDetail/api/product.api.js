const productDetails = [
  {
    id: 'shoe-01',
    name: 'Aero Runner XR',
    price: 219,
    discount: 27,
    imageUrl: 'https://images.unsplash.com/photo-1519741497560-0dc0b1c21d6f?auto=format&fit=crop&w=900&q=80',
    description: 'รองเท้ารุ่น Aero Runner XR ให้ความเบาและดีไซน์ทันสมัย เหมาะกับทุกลุคของคุณ',
    features: ['น้ำหนักเบา', 'พื้นรองรับแรงกระแทก', 'ผ้านุ่มระบายอากาศ'],
  },
  {
    id: 'shoe-02',
    name: 'Nimbus Street Pro',
    price: 189,
    discount: 27,
    imageUrl: 'https://images.unsplash.com/photo-1528701800489-20b2ce8af06a?auto=format&fit=crop&w=900&q=80',
    description: 'Nimbus Street Pro เพิ่มความมั่นใจในการเดินทางพร้อมสไตล์สตรีทสุดคูล',
    features: ['ดีไซน์สตรีท', 'พื้นยึดเกาะดี', 'วัสดุทนทาน'],
  },
  {
    id: 'shoe-03',
    name: 'Lunar Glide Elite',
    price: 199,
    discount: 29,
    imageUrl: 'https://images.unsplash.com/photo-1515548212794-7a36b74a4b39?auto=format&fit=crop&w=900&q=80',
    description: 'Lunar Glide Elite มอบทั้งความสบายและลุคหรูสำหรับทุกกิจกรรม',
    features: ['สไตล์หรู', 'ซัพพอร์ตอุ้งเท้า', 'พื้นยืดหยุ่น'],
  },
]

export async function fetchProductDetailsApi(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = productDetails.find((item) => item.id === id) || productDetails[0]
      resolve(result)
    }, 250)
  })
}
