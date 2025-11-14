"use client"

import { useState, useEffect } from "react"
import { Plus, Package } from 'lucide-react'
import ProductModal from "@/components/product-modal"
import ProductCard from "@/components/product-card"
import Header from "@/components/header"

interface Product {
  id: string
  name: string
  category: string
  costPrice: number
  sellPrice: number
  quantity: number
  sku: string
  image: string
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  // Load products from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem("pos_products")
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    }
  }, [])

  // Save products to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("pos_products", JSON.stringify(products))
  }, [products])

  const handleAddProduct = (newProduct: Omit<Product, "id">) => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? { ...newProduct, id: editingProduct.id } : p)))
      setEditingProduct(null)
    } else {
      setProducts([...products, { ...newProduct, id: Date.now().toString() }])
    }
    setIsModalOpen(false)
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingProduct(null)
  }

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const stats = {
    totalProducts: products.length,
    totalValue: products.reduce((sum, p) => sum + p.quantity * p.sellPrice, 0),
    totalCost: products.reduce((sum, p) => sum + p.quantity * p.costPrice, 0),
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-card rounded-xl p-7 shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all duration-300 group">
            <p className="text-muted-foreground text-sm font-bold uppercase tracking-wide">Total Products</p>
            <p className="text-4xl font-bold mt-3 text-primary group-hover:scale-110 transition-transform duration-300 inline-block">
              {stats.totalProducts}
            </p>
          </div>
          <div className="bg-card rounded-xl p-7 shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all duration-300 group">
            <p className="text-muted-foreground text-sm font-bold uppercase tracking-wide">Total Value (Sell)</p>
            <p className="text-4xl font-bold mt-3 text-primary group-hover:scale-110 transition-transform duration-300 inline-block">
              ₹{stats.totalValue.toLocaleString()}
            </p>
          </div>
          <div className="bg-card rounded-xl p-7 shadow-sm border border-border hover:shadow-md hover:border-accent/20 transition-all duration-300 group">
            <p className="text-muted-foreground text-sm font-bold uppercase tracking-wide">Total Profit</p>
            <p className="text-4xl font-bold mt-3 text-accent group-hover:scale-110 transition-transform duration-300 inline-block">
              ₹{(stats.totalValue - stats.totalCost).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <input
            type="text"
            placeholder="Search by name, category, or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-5 py-3 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-medium transition-all duration-200"
          />
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200 whitespace-nowrap shadow-sm hover:shadow-md active:scale-95"
          >
            <Plus size={20} strokeWidth={2.5} />
            Add Product
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <Package size={56} className="text-muted-foreground mb-4 opacity-40" />
              <p className="text-muted-foreground text-lg font-medium">
                {products.length === 0 ? "No products yet. Add one to get started!" : "No products match your search."}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <ProductModal
          onClose={handleCloseModal}
          onSubmit={handleAddProduct}
          initialProduct={editingProduct || undefined}
        />
      )}
    </div>
  )
}
