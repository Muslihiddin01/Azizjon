/** @type {import('next').NextConfig} */
const nextConfig = {
  // Корень проекта — эта папка (выше по диску лежит чужой package-lock.json)
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
