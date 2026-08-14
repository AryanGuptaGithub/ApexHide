// "use client"

// import { useState, useEffect } from "react"
// import { Navigation } from "@/components/navigation"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
// import Link from "next/link"
// import Image from "next/image"

// export default function HomePage() {
//   const [currentSlide, setCurrentSlide] = useState(0)
//   const [isAutoPlay, setIsAutoPlay] = useState(true)

//   const heroSlides = [
//     {
//       image: "1.jpg",
//       title: "",
//       subtitle: "",
//     },
//     {
//       image: "2.jpg",
//       title: "",
//       subtitle: "",
//     },
//     {
//       image: "3.jpg",
//       title: "",
//       subtitle: "",
//     },
//     {
//       image: "4.jpg",
//       title: "",
//       subtitle: "",
//     },
//   ]

//   useEffect(() => {
//     if (!isAutoPlay) return
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
//     }, 5000)
//     return () => clearInterval(timer)
//   }, [isAutoPlay, heroSlides.length])

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
//     setIsAutoPlay(false)
//   }

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
//     setIsAutoPlay(false)
//   }

//   return (
//     <div className="min-h-screen">
//       <Navigation />

//       {/* Hero Carousel Section */}
//       <section className="relative bg-black pt-20 sm:pt-24 lg:pt-28">
//         <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="relative w-full aspect-[3/4] sm:aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
//             {/* Slides */}
//             {heroSlides.map((slide, index) => (
//               <div
//               key={index}
//               className={`absolute inset-0 transition-opacity duration-1000 ${
//                 index === currentSlide ? "opacity-100" : "opacity-0"
//               }`}
//             >
//               <div className="relative h-full w-full">
//                 <Image
//                   src={slide.image.startsWith("http") ? slide.image : `/${slide.image}`}
//                   alt={slide.title || `Slide ${index + 1}`}
//                   fill
//                   sizes="(min-width:1280px) 100vw, (min-width:768px) 100vw, 100vw"
//                   className="object-contain sm:object-cover sm:object-center"
//                   priority={index === 0}
//                 />
//               </div>
//               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
//             </div>
//           ))}

//           {/* Content Overlay */}
//           <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4 sm:px-6 md:px-8">
//             <div className="text-center max-w-3xl">
//               <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 text-balance">
//                 {heroSlides[currentSlide].title}
//               </h1>
//               <p className="text-base sm:text-lg md:text-2xl text-white/90 mb-8">{heroSlides[currentSlide].subtitle}</p>
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <Button
//                   size="lg"
//                   className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-sm sm:text-base font-semibold tracking-wide"
//                 >
//                   Opening Soon
//                   <ArrowRight className="ml-2 h-5 w-5" />
//                 </Button>
//                 <Button
//                   size="lg"
//                   variant="outline"
//                   className="w-full sm:w-auto border-white text-white hover:bg-white/10 px-8 py-3 text-sm sm:text-base font-semibold tracking-wide bg-transparent"
//                 >
//                   Learn More
//                 </Button>
//               </div>
//             </div>
//           </div>

//           {/* Navigation Controls */}
//           <button
//             onClick={prevSlide}
//             className="absolute left-3 sm:left-4 md:left-8 bottom-6 sm:bottom-auto sm:top-1/2 translate-y-0 sm:-translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-2 sm:p-3 rounded-full transition-colors"
//             aria-label="Previous slide"
// >            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
//           </button>
//           <button
//             onClick={nextSlide}
//             className="absolute right-3 sm:right-4 md:right-8 bottom-6 sm:bottom-auto sm:top-1/2 translate-y-0 sm:-translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-2 sm:p-3 rounded-full transition-colors"
//             aria-label="Next slide"
//           >
//             <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
//           </button>

//           {/* Slide Indicators */}
//           <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
//             {heroSlides.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => {
//                   setCurrentSlide(index)
//                   setIsAutoPlay(false)
//                 }}
//                 className={`h-2 rounded-full transition-all ${
//                   index === currentSlide ? "bg-accent w-8" : "bg-white/40 w-2"
//                 }`}
//                 aria-label={`Go to slide ${index + 1}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>

//       {/* Product Categories Section */}
//       <section id="collections" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
//               Collections
//             </h2>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//               Explore our carefully curated collections of premium bags and accessories
//             </p>
//           </div>

//           {/* Category Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               {
//                 title: "Handbags",
//                 subtitle: "Elegant & Timeless",
//                 brand :"Elelux",
//                 image:
//                   "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%5B1%5D-Ckh9zz2cD5LTTDo1LYVh58osZ9EGIy.jpg",
//                 color: "from-orange-900/40",
//               },
//               {
//                 title: "Shoes",
//                 subtitle: "Professional Style",
//                 brand :"Prostep",
//                 image: "/shoes.jpg",
//                 color: "from-amber-900/40",
//               },
//               {
//                 title: "Travel Luggage",
//                 subtitle: "Durable & Reliable",
//                 brand :"Elelux",
//                 image:
//                   "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4%5B1%5D-RtjVuWtiWe0D6dWS06ofBado1QndRG.jpg",
//                 color: "from-slate-900/40",
//               },
//               {
//                 title: "Business Cases",
//                 subtitle: "Executive Collection",
//                 brand :"Elelux",
//                 image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-94R9XbI3xtYhtnKZ4YvvERNnFhRviO.jpg",
//                 color: "from-red-900/40",
//               },
//               {
//                 title: "Wallets",
//                 subtitle: "Premium Quality",
//                 brand :"Elelux",
//                 image: "/wallat.jpg",
//                 color: "from-red-900/40",
//               },
//               {
//                 title: "Belts",
//                 subtitle: "Stylish & Comfortable",
//                 brand :"Elelux",
//                 image: "/belt.jpg",
//                 color: "from-red-900/40",
//               },
//               {
//                 title: "Leather KeyChains",
//                 subtitle: "Premium Quality",
//                 brand :"Elelux",
//                 image: "/keychain.jpg",
//                 color: "from-red-900/40",
//               },
//             ].map((category, index) => (
//               <Link key={index} href={`#shop`} className="group">
//                 <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
//                   <img
//                     src={category.image || "/placeholder.svg"}
//                     alt={category.title}
//                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                   />
//                   <div
//                     className={`absolute inset-0 bg-gradient-to-t ${category.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
//                   />
//                   <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
//                     <h3 className="font-serif text-2xl font-bold text-white mb-1">{category.title}</h3>
//                     <p className="text-sm text-white/80">{category.subtitle}</p>
//                      <p className="text-sm text-white/80">{category.brand}</p>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
//               Featured Products
//             </h2>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//               Discover our latest premium pieces, handpicked for their exceptional craftsmanship
//             </p>
//           </div>

//           {/* Product Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {[
//               {
//                 name: "Compact Business Briefcase",
//                 price: "₹000.00",
//                 image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-0Ibc8m9TGPOKbAgSkt5HyzbXIl0UOe.jpg",
//                 color: "Navy Blue",
//               },
//               {
//                 name: "Professional Leather Briefcase",
//                 price: "₹000.00",
//                 image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-7v99mZmmf2vudTasyiJwZST9uSD0WT.jpg",
//                 color: "Jet Black",
//               },
//               {
//                 name: "Cognac Shoulder Bag",
//                 price: "₹000.00",
//                 image:
//                   "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/EleLux%20product-BEvOPo4AqTF1bZ4MI8Idc2osejRv5F.jpg",
//                 color: "Cognac Brown",
//               },
//               {
//                 name: "Premium Laptop Briefcase",
//                 price: "₹000.00",
//                 image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-9hxbuAxi3MRPAJA9CiBSFREn6jUP41.jpg",
//                 color: "Midnight Navy",
//               },
//             ].map((product, index) => (
//               <div key={index} className="group">
//                 <div className="relative aspect-square overflow-hidden rounded-lg bg-background mb-4 border border-border">
//                   <img
//                     src={product.image || "/placeholder.svg"}
//                     alt={product.name}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <p className="text-sm text-accent font-semibold tracking-wider">{product.color}</p>
//                   <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-accent transition-colors">
//                     {product.name}
//                   </h3>
//                   {/* <p className="text-2xl font-bold text-foreground">{product.price}</p> */}
//                   <Button className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
//                     Add to Cart
//                   </Button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Premium Features Section */}
//       <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-balance">Why Choose APEX HIDE</h2>
//             <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
//               Premium quality meets affordable luxury
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
//             {[
//               {
//                 title: "Unmatched Quality",
//                 description: "Crafted from premium materials with meticulous attention to detail",
//               },
//               { title: "Timeless Design", description: "Collections that transcend trends and last for generations" },
//               { title: "Exceptional Value", description: "Luxury products at accessible price points" },
//             ].map((feature, index) => (
//               <div key={index} className="text-center">
//                 <div className="w-16 h-16 rounded-full bg-accent mx-auto mb-6 flex items-center justify-center font-serif text-2xl font-bold text-accent-foreground">
//                   {index + 1}
//                 </div>
//                 <h3 className="font-serif text-2xl font-bold mb-3">{feature.title}</h3>
//                 <p className="text-primary-foreground/80 leading-relaxed">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Newsletter Section */}
//       <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
//         <div className="max-w-2xl mx-auto text-center">
//           <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
//             Launching Soon
//           </h2>
//           <p className="text-lg text-muted-foreground mb-8">
//             Be the first to know when APEX HIDE opens its doors. Join our exclusive early-access list for launch day
//             specials and insider offers.
//           </p>
//           {/* <div className="flex gap-3 max-w-md mx-auto">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="flex-1 px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
//             />
//             <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 font-semibold">
//               Notify Me
//             </Button>
//           </div> */}
//         </div>
//       </section>

//       <Footer />
//     </div>
//   )
// }

"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, ArrowRight, Loader2 } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

// HomeCarousel Component
function HomeCarousel({ images }) {
  const staticImages = [
    { _id: "1", url: "/1.jpg" },
    { _id: "2", url: "/2.jpg" },
    { _id: "3", url: "/3.jpg" },
    { _id: "4", url: "/4.jpg" },
  ]

  const carouselImages = images || staticImages
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  const [isImageLoading, setIsImageLoading] = useState(true)

  useEffect(() => {
    if (!autoPlay || carouselImages.length === 0) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [autoPlay, carouselImages.length])

  useEffect(() => {
    setIsImageLoading(true)
  }, [currentIndex])

  if (!carouselImages || carouselImages.length === 0) return null

  const goToPrevious = () => {
    setAutoPlay(false)
    setIsImageLoading(true)
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  const goToNext = () => {
    setAutoPlay(false)
    setIsImageLoading(true)
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length)
  }

  const currentImage = carouselImages[currentIndex]

  return (
    <div
      className="relative w-full bg-black overflow-hidden"
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goToPrevious()
        if (e.key === "ArrowRight") goToNext()
      }}
      tabIndex={0}
    >
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
        {currentImage && (
          <div className="relative w-full h-full">
            <img
              src={currentImage.url}
              alt={currentImage.title || "Carousel image"}
              className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
                isImageLoading ? "opacity-0" : "opacity-100"
              }`}
              onLoad={() => setIsImageLoading(false)}
            />

            {isImageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <Loader2 className="h-10 w-10 animate-spin text-white" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        )}

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4 sm:px-6 md:px-8">
          <div className="text-center max-w-3xl">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4">
              {currentImage?.title || ""}
            </h1>
            <p className="text-base sm:text-lg md:text-2xl text-white/90 mb-8">
              {currentImage?.description || ""}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-sm sm:text-base font-semibold rounded-md inline-flex items-center justify-center">
                Opening Soon
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 px-8 py-3 text-sm sm:text-base font-semibold bg-transparent rounded-md">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Navigation buttons */}
        {carouselImages.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-3 sm:left-4 md:left-8 bottom-6 sm:bottom-auto sm:top-1/2 translate-y-0 sm:-translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-2 sm:p-3 rounded-full transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-3 sm:right-4 md:right-8 bottom-6 sm:bottom-auto sm:top-1/2 translate-y-0 sm:-translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-2 sm:p-3 rounded-full transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </>
        )}

        {/* Dots */}
        {carouselImages.length > 1 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
            {carouselImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setAutoPlay(false)
                  setIsImageLoading(true)
                  setCurrentIndex(idx)
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? "bg-orange-600 w-8" : "bg-white/40 w-2"
                }`}
              />
            ))}
          </div>
        )}

        {/* Slide Counter */}
        {carouselImages.length > 1 && (
          <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs sm:text-sm z-20">
            {currentIndex + 1} / {carouselImages.length}
          </div>
        )}
      </div>
    </div>
  )
}

// Navigation Component
// function Navigation() {
//   return (
//     <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <div className="font-serif text-2xl font-bold text-gray-900">APEX HIDE</div>
//           <div className="hidden md:flex space-x-8">
//             <a href="#collections" className="text-gray-700 hover:text-orange-600 transition-colors">Collections</a>
//             <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">About</a>
//             <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</a>
//           </div>
//         </div>
//       </div>
//     </nav>
//   )
// }

// // Footer Component
// function Footer() {
//   return (
//     <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto text-center">
//         <div className="font-serif text-2xl font-bold mb-4">APEX HIDE</div>
//         <p className="text-white/60 mb-6">Premium Leather Goods & Accessories</p>
//         <div className="flex justify-center space-x-6 mb-6">
//           <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
//           <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a>
//           <a href="#" className="text-white/60 hover:text-white transition-colors">Contact</a>
//         </div>
//         <p className="text-white/40 text-sm">© 2024 APEX HIDE. All rights reserved.</p>
//       </div>
//     </footer>
//   )
// }

// Main HomePage Component
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Carousel Section */}
      <section className="pt-16 sm:pt-20">
        <HomeCarousel />
      </section>

      {/* Product Categories Section */}
      <section id="collections" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Collections
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our carefully curated collections of premium bags and accessories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Handbags",
                subtitle: "Elegant & Timeless",
                brand: "Elelux",
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%5B1%5D-Ckh9zz2cD5LTTDo1LYVh58osZ9EGIy.jpg",
              },
              {
                title: "Shoes",
                subtitle: "Professional Style",
                brand: "Prostep",
                image: "/shoes.jpg",
              },
              {
                title: "Travel Luggage",
                subtitle: "Durable & Reliable",
                brand: "Elelux",
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4%5B1%5D-RtjVuWtiWe0D6dWS06ofBado1QndRG.jpg",
              },
              {
                title: "Business Cases",
                subtitle: "Executive Collection",
                brand: "Elelux",
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-94R9XbI3xtYhtnKZ4YvvERNnFhRviO.jpg",
              },
              {
                title: "Wallets",
                subtitle: "Premium Quality",
                brand: "Elelux",
                image: "/wallat.jpg",
              },
              {
                title: "Belts",
                subtitle: "Stylish & Comfortable",
                brand: "Elelux",
                image: "/belt.jpg",
              },
              {
                title: "Leather KeyChains",
                subtitle: "Premium Quality",
                brand: "Elelux",
                image: "/keychain.jpg",
              },
            ].map((category, index) => (
              <a key={index} href="#shop" className="group">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
                    <h3 className="font-serif text-2xl font-bold text-white mb-1">{category.title}</h3>
                    <p className="text-sm text-white/80">{category.subtitle}</p>
                    <p className="text-sm text-white/80">{category.brand}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our latest premium pieces, handpicked for their exceptional craftsmanship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Compact Business Briefcase",
                price: "₹000.00",
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-0Ibc8m9TGPOKbAgSkt5HyzbXIl0UOe.jpg",
                color: "Navy Blue",
              },
              {
                name: "Professional Leather Briefcase",
                price: "₹000.00",
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-7v99mZmmf2vudTasyiJwZST9uSD0WT.jpg",
                color: "Jet Black",
              },
              {
                name: "Cognac Shoulder Bag",
                price: "₹000.00",
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/EleLux%20product-BEvOPo4AqTF1bZ4MI8Idc2osejRv5F.jpg",
                color: "Cognac Brown",
              },
              {
                name: "Premium Laptop Briefcase",
                price: "₹000.00",
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-9hxbuAxi3MRPAJA9CiBSFREn6jUP41.jpg",
                color: "Midnight Navy",
              },
            ].map((product, index) => (
              <div key={index} className="group">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-white mb-4 border border-gray-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-orange-600 font-semibold tracking-wider">{product.color}</p>
                  <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                    {product.name}
                  </h3>
                  <button className="w-full mt-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Why Choose APEX HIDE</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Premium quality meets affordable luxury
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Unmatched Quality",
                description: "Crafted from premium materials with meticulous attention to detail",
              },
              {
                title: "Timeless Design",
                description: "Collections that transcend trends and last for generations",
              },
              {
                title: "Exceptional Value",
                description: "Luxury products at accessible price points",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-orange-600 mx-auto mb-6 flex items-center justify-center font-serif text-2xl font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="font-serif text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/80 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Launching Soon
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Be the first to know when APEX HIDE opens its doors. Join our exclusive early-access list for launch day specials and insider offers.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}