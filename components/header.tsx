import { Package } from "lucide-react"

export default function Header() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-40 shadow-sm backdrop-blur-sm bg-card/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-gradient-to-br from-primary to-primary/80 rounded-xl shadow-sm">
            <Package size={24} className="text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight">POS Inventory</h1>
            <p className="text-sm font-medium text-muted-foreground">Professional inventory management</p>
          </div>
        </div>
      </div>
    </header>
  )
}
