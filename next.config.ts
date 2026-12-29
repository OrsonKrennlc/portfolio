export default {
  devIndicators:false,
  ...(process.env.NEXT_PUBLIC_PAGES==='1'?{
    output:'export' as const,
    basePath:'/portfolio',
    trailingSlash:true,
    distDir:'out'
  }:{})
}
