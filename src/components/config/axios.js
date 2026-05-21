import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:4001/api/v2", // ชี้ไปที่พอร์ตหลังบ้านของคุณ
  withCredentials: true, // 🌟 บังคับให้เบราว์เซอร์รับ-ส่งคุกกี้ JWT ข้ามโดเมน
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;