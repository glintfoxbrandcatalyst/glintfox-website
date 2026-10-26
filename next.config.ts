import type { NextConfig } from "next";

const nextConfig: NextConfig = {

   images: {
      remotePatterns: [
         {
            protocol: 'https',
            hostname: 'images.pexels.com',
            pathname: '/**',
         },
         {
            protocol: 'https',
            hostname: 'cdn.21st.dev',
            pathname: '/**',
         },
      ],
   },
   allowedDevOrigins: ['admonitory-kasandra-penitently.ngrok-free.dev']

};

export default nextConfig;
