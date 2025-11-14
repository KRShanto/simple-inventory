"use client"

import { Trash2, Edit2 } from "lucide-react"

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

interface ProductCardProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export default function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const profit = (product.sellPrice - product.costPrice) * product.quantity
  const margin = (((product.sellPrice - product.costPrice) / product.sellPrice) * 100).toFixed(1)

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 group animate-fade-in h-full flex flex-col">
      {/* Image Container */}
      <div className="relative h-32 bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
        {product.image ? (
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted/50">
            <div className="text-5xl opacity-30">📦</div>
          </div>
        )}
        {product.quantity === 0 && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white font-bold text-sm tracking-wide">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-3 flex-1">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1.5">{product.category}</p>
          <h3 className="text-sm font-bold text-foreground line-clamp-2 mb-1">{product.name}</h3>
          <p className="text-xs font-medium text-muted-foreground">SKU: {product.sku}</p>
        </div>

        {/* Pricing */}
        <div className="bg-muted/50 rounded-lg p-3 mb-3 space-y-1.5 border border-border/50">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-muted-foreground">Cost</span>
            <span className="text-sm font-semibold text-foreground">₹{product.costPrice}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-muted-foreground">Sell</span>
            <span className="text-sm font-bold text-primary">₹{product.sellPrice}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-border/30">
            <span className="text-xs font-medium text-muted-foreground">Margin</span>
            <span className="text-sm font-bold text-accent">{margin}%</span>
          </div>
        </div>

        {/* Quantity & Profit */}
        <div className="flex justify-between items-center mb-3 pb-3 border-b border-border/50">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Qty</p>
            <p
              className={`text-xl font-bold tracking-tight ${product.quantity === 0 ? "text-destructive" : "text-foreground"}`}
            >
              {product.quantity}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-muted-foreground">Total Profit</p>
            <p className="text-lg font-bold text-primary">₹{profit}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 py-2.5 px-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-95"
          >
            <Edit2 size={16} />
            Edit
          </button>
          <button
            onClick={() => {
              if (confirm("Are you sure?")) onDelete(product.id)
            }}
            className="py-2.5 px-3 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg font-semibold text-sm flex items-center justify-center transition-all duration-200 active:scale-95"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
