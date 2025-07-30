"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ShoppingCart, Star, Filter, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/contexts/cart-context"

export default function ShopSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const { addToCart } = useCart()

  const products = [
    {
      id: 1,
      name: "Social Media Template Pack",
      price: 999,
      originalPrice: 1999,
      category: "templates",
      type: "paid",
      rating: 4.8,
      reviews: 124,
      image: "/placeholder.svg?height=300&width=300",
      description: "50+ professionally designed social media templates",
    },
    {
      id: 2,
      name: "AI Content Strategy Guide",
      price: 0,
      category: "strategy",
      type: "free",
      rating: 4.9,
      reviews: 89,
      image: "/placeholder.svg?height=300&width=300",
      description: "Complete guide to AI-powered content strategy",
    },
    {
      id: 3,
      name: "Marketing Automation Toolkit",
      price: 2499,
      originalPrice: 4999,
      category: "tools",
      type: "paid",
      rating: 4.7,
      reviews: 67,
      image: "/placeholder.svg?height=300&width=300",
      description: "Advanced automation tools for marketing campaigns",
    },
    {
      id: 4,
      name: "Brand Identity Kit",
      price: 1499,
      category: "templates",
      type: "paid",
      rating: 4.6,
      reviews: 156,
      image: "/placeholder.svg?height=300&width=300",
      description: "Complete brand identity design templates",
    },
    {
      id: 5,
      name: "Email Marketing Templates",
      price: 0,
      category: "templates",
      type: "free",
      rating: 4.5,
      reviews: 203,
      image: "/placeholder.svg?height=300&width=300",
      description: "Professional email marketing templates",
    },
    {
      id: 6,
      name: "Analytics Dashboard Pro",
      price: 3999,
      category: "tools",
      type: "paid",
      rating: 4.9,
      reviews: 45,
      image: "/placeholder.svg?height=300&width=300",
      description: "Advanced analytics and reporting dashboard",
    },
  ]

  const filteredProducts = products.filter((product) => {
    const matchesFilter = filter === "all" || product.type === filter
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <section id="shop" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 bg-clip-text text-transparent">
              Digital Shop
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Premium templates, strategy packs, and AI tools to supercharge your marketing
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 mb-12 items-center justify-between"
        >
          <div className="flex gap-2">
            {[
              { key: "all", label: "All Products" },
              { key: "free", label: "Free" },
              { key: "paid", label: "Paid" },
            ].map((filterOption) => (
              <Button
                key={filterOption.key}
                variant={filter === filterOption.key ? "default" : "outline"}
                onClick={() => setFilter(filterOption.key)}
                className={filter === filterOption.key ? "bg-gradient-to-r from-blue-600 to-green-600" : ""}
              >
                <Filter className="h-4 w-4 mr-2" />
                {filterOption.label}
              </Button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {product.type === "free" && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    FREE
                  </div>
                )}
                {product.originalPrice && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{product.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{product.description}</p>

                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">
                      {product.price === 0 ? "FREE" : `₹${product.price}`}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>

                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
