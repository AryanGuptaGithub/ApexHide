"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Minus, Plus, X } from "lucide-react"
import Link from "next/link"

interface CartItem {
  id: number
  name: string
  price: number
  image: string
  category: string
  color: string
  quantity: number
}

const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: "EleLux Premium Handbag",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%5B1%5D-Ckh9zz2cD5LTTDo1LYVh58osZ9EGIy.jpg",
    category: "Handbags",
    color: "Midnight Black",
    quantity: 1,
  },
  {
    id: 2,
    name: "Executive Travel Briefcase",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-94R9XbI3xtYhtnKZ4YvvERNnFhRviO.jpg",
    category: "Business Cases",
    color: "Cognac Brown",
    quantity: 1,
  },
  {
    id: 3,
    name: "Compact Business Briefcase",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-0Ibc8m9TGPOKbAgSkt5HyzbXIl0UOe.jpg",
    category: "Business Cases",
    color: "Navy Blue",
    quantity: 1,
  },
  {
    id: 4,
    name: "Professional Leather Briefcase",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-7v99mZmmf2vudTasyiJwZST9uSD0WT.jpg",
    category: "Business Cases",
    color: "Jet Black",
    quantity: 1,
  },
  
  {
    id: 5,
    name: "Premium Laptop Briefcase",
    price: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-9hxbuAxi3MRPAJA9CiBSFREn6jUP41.jpg",
    category: "Business Cases",
    color: "Midnight Navy",
    quantity: 1,
  },
]

export function CartContent() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 500 ? 0 : 25
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground mb-8">Your cart is empty</p>
        <Link href="/shop">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Continue Shopping
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-6">
        {cartItems.map((item) => (
          <div key={`${item.id}-${item.color}`} className="flex gap-6 pb-6 border-b border-border">
            <div className="w-32 h-40 bg-muted overflow-hidden flex-shrink-0 rounded-lg">
              <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium text-foreground font-serif text-lg">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                    <p className="text-sm text-muted-foreground">{item.color}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} className="h-8 w-8">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-foreground font-semibold">₹{item.price}</p>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="h-8 w-8 bg-transparent"
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="text-sm w-8 text-center">{item.quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="h-8 w-8 bg-transparent"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <div className="bg-muted/30 border border-border p-6 sticky top-24 rounded-lg">
          <h2 className="font-serif text-2xl font-light text-foreground mb-6">Order Summary</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-foreground">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
            </div>
            {subtotal < 500 && <p className="text-xs text-muted-foreground">Free shipping on orders over ₹500</p>}
            <div className="pt-4 border-t border-border flex justify-between">
              <span className="font-medium text-foreground">Total</span>
              <span className="font-medium text-foreground">₹{total}</span>
            </div>
          </div>

          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 mb-4">
            Proceed to Checkout
          </Button>

          <Link href="/shop">
            <Button variant="outline" className="w-full bg-transparent">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
