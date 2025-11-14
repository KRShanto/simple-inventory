"use client"

import type React from "react"
import { useState, useRef } from "react"
import { X, Upload, Check } from 'lucide-react'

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

interface ProductModalProps {
  onClose: () => void
  onSubmit: (product: Omit<Product, "id">) => void
  initialProduct?: Product
}

export default function ProductModal({ onClose, onSubmit, initialProduct }: ProductModalProps) {
  const [formData, setFormData] = useState<Omit<Product, "id">>({
    name: initialProduct?.name || "",
    category: initialProduct?.category || "",
    costPrice: initialProduct?.costPrice || 0,
    sellPrice: initialProduct?.sellPrice || 0,
    quantity: initialProduct?.quantity || 0,
    sku: initialProduct?.sku || "",
    image: initialProduct?.image || "",
  })

  const fileInputRef = useRef<HTMLInputElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number.parseFloat(value) || 0 : value,
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setFormData((prev) => ({
          ...prev,
          image: event.target?.result as string,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.sku) {
      onSubmit(formData)
    }
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in backdrop-blur-md"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="bg-card rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-slide-in border border-border/50 shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-primary/5 via-card to-card border-b border-border/30 p-6 flex items-center justify-between backdrop-blur-sm overflow-hidden">
          <div>
            <h2 className="text-2xl font-bold text-foreground tracking-tight">
              {initialProduct ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-xs text-muted-foreground mt-1 font-medium">Fill in product details below</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-all duration-200 active:scale-95 group"
          >
            <X size={20} className="text-foreground group-hover:rotate-90 transition-transform duration-300" strokeWidth={2.5} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-bold text-foreground mb-3 tracking-tight">Product Image</label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border/40 rounded-xl p-6 cursor-pointer hover:bg-primary/5 hover:border-primary/60 transition-all duration-300 flex flex-col items-center justify-center group bg-muted/30"
            >
              {formData.image ? (
                <div className="relative">
                  <img
                    src={formData.image || "/placeholder.svg"}
                    alt="preview"
                    className="w-32 h-32 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-all duration-300 flex items-center justify-center">
                    <Upload size={24} className="text-white/0 group-hover:text-white/70 transition-all duration-300" />
                  </div>
                </div>
              ) : (
                <>
                  <Upload size={32} className="text-muted-foreground mb-2 group-hover:text-primary transition-all duration-300 group-hover:scale-110" />
                  <p className="text-sm font-medium text-muted-foreground">Click to upload image</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">PNG, JPG up to 5MB</p>
                </>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-bold text-foreground mb-2 tracking-tight">Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
              className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 font-medium"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-bold text-foreground mb-2 tracking-tight">Category *</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              placeholder="e.g., Electronics, Clothing"
              className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 font-medium"
              required
            />
          </div>

          {/* SKU */}
          <div>
            <label className="block text-sm font-bold text-foreground mb-2 tracking-tight">SKU *</label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleInputChange}
              placeholder="e.g., SKU-001"
              className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 font-medium"
              required
            />
          </div>

          {/* Cost Price */}
          <div>
            <label className="block text-sm font-bold text-foreground mb-2 tracking-tight">Cost Price *</label>
            <input
              type="number"
              name="costPrice"
              value={formData.costPrice}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 font-medium"
              required
            />
          </div>

          {/* Sell Price */}
          <div>
            <label className="block text-sm font-bold text-foreground mb-2 tracking-tight">Sell Price *</label>
            <input
              type="number"
              name="sellPrice"
              value={formData.sellPrice}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 font-medium"
              required
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-bold text-foreground mb-2 tracking-tight">Quantity *</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
              placeholder="0"
              className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 font-medium"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-6 border-t border-border/30">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-lg border border-border/40 text-foreground hover:bg-muted/50 transition-all duration-200 font-semibold active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 font-semibold active:scale-95 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
            >
              <Check size={18} className="group-hover:scale-110 transition-transform duration-300" />
              {initialProduct ? "Update" : "Add"} Product
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
