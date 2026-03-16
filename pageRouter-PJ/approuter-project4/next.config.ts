import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  logging:{
    fetches:{
      fullUrl: true, //이 프로젝트에 발생하는 모든 로그를 터미널에 알려준다
    }
  },
  images:{
    domains: ["shopping-phinf.pstatic.net"],
  }
};

export default nextConfig;
