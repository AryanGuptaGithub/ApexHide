"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, ShoppingBag } from "lucide-react"
import Link from "next/link"

interface WishlistItem {
  id: number
  name: string
  price: number
  image: string
  category: string
  colors: string[]
}

const initialWishlistItems: WishlistItem[] = [
  {
    id: 1,
    name: "EleLux Premium Handbag",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%5B1%5D-Ckh9zz2cD5LTTDo1LYVh58osZ9EGIy.jpg",
    category: "Handbags",
    colors: ["Jet Black", "Midnight Navy", "Cognac Brown"],
  },
  {
    id: 2,
    name: "Executive Travel Briefcase",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4%5B1%5D-RtjVuWtiWe0D6dWS06ofBado1QndRG.jpg",
    category: "Business Cases",
    colors: ["Midnight Navy", "Jet Black"],
  },
  {
    id: 3,
    name: "Compact Business Briefcase",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-0Ibc8m9TGPOKbAgSkt5HyzbXIl0UOe.jpg",
    category: "Business Cases",
    colors: ["Navy Blue", "Jet Black"],
  },
  {
    id: 4,
    name: "Professional Leather Briefcase",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-7v99mZmmf2vudTasyiJwZST9uSD0WT.jpg",
    category: "Business Cases",
    colors: ["Jet Black", "Deep Brown"],
  },
  {
    id: 5,
    name: "Cognac Shoulder Bag",
    price: 0,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/EleLux%20product-BEvOPo4AqTF1bZ4MI8Idc2osejRv5F.jpg",
    category: "Handbags",
    colors: ["Cognac Brown", "Espresso"],
  },
]

export function WishlistContent() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(initialWishlistItems)

  const removeItem = (id: number) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id))
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground mb-8">Your wishlist is empty</p>
        <Link href="/shop">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Discover Products
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 cursor-pointer">
      {wishlistItems.map((item) => (
        <div key={item.id} className="group relative">
          {/* <Link href={`/product/${item.id}`}> */}
            <div className="aspect-[3/4] mb-4 overflow-hidden bg-muted">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          {/* </Link> */}

          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={() => removeItem(item.id)}
          >
            <X className="h-4 w-4" />
          </Button>

          <div className="space-y-2">
            {/* <Link href={`/product/${item.id}`}> */}
              <h3 className="text-base font-medium text-foreground group-hover:text-accent transition-colors cursor-pointer">
                {item.name}
              </h3>
            {/* </Link> */}
            {/* <p className="text-sm text-muted-foreground">₹{item.price}</p> */}
            <p className="text-xs text-muted-foreground">{item.category}</p>

            {/* <Link href={`/product/${item.id}`}> */}
              <Button size="sm" className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer">
                <ShoppingBag className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
            {/* </Link> */}
          </div>
        </div>
      ))}
    </div>
  )
}
