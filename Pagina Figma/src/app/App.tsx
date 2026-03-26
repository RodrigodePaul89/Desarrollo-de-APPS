import { useState, useMemo } from 'react';
import { ShoppingCart, Search, Menu, Dumbbell } from 'lucide-react';
import { ProductCard, Product } from './components/ProductCard';
import { ShoppingCartDrawer, CartItem } from './components/ShoppingCartDrawer';
import { CategoryFilter } from './components/CategoryFilter';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';

const products: Product[] = [
  {
    id: 1,
    name: 'Zapatillas Running Pro X',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1695459468644-717c8ae17eed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBzbmVha2Vyc3xlbnwxfHx8fDE3NzQ0NDU4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Calzado',
    rating: 4.5,
    inStock: true,
  },
  {
    id: 2,
    name: 'Balón de Fútbol Profesional',
    price: 34.99,
    originalPrice: 49.99,
    image: 'https://images.unsplash.com/photo-1520804427361-98ca0a7b8b78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBiYWxsJTIwZm9vdGJhbGx8ZW58MXx8fHwxNzc0NDM5MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Balones',
    rating: 4.8,
    inStock: true,
  },
  {
    id: 3,
    name: 'Balón de Baloncesto Premium',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1704830081428-2db85de99d6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwc3BvcnRzfGVufDF8fHx8MTc3NDQ5NzQyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Balones',
    rating: 4.6,
    inStock: true,
  },
  {
    id: 4,
    name: 'Raqueta de Tenis Competition',
    price: 159.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjByYWNrZXQlMjBzcG9ydHN8ZW58MXx8fHwxNzc0NDYyMTAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Raquetas',
    rating: 4.7,
    inStock: true,
  },
  {
    id: 5,
    name: 'Tapete de Yoga Premium',
    price: 39.99,
    originalPrice: 59.99,
    image: 'https://images.unsplash.com/photo-1746796751590-a8c0f15d4900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWF0JTIwZml0bmVzc3xlbnwxfHx8fDE3NzQzNzk3MDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Fitness',
    rating: 4.4,
    inStock: true,
  },
  {
    id: 6,
    name: 'Set de Mancuernas Ajustables',
    price: 129.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1623874228601-f4193c7b1818?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdW1iYmVsbCUyMHdlaWdodHMlMjBneW18ZW58MXx8fHwxNzc0NDk3NDIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Fitness',
    rating: 4.9,
    inStock: true,
  },
  {
    id: 7,
    name: 'Bicicleta de Montaña MTB',
    price: 599.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1631090626454-a0d8c2d02ee7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwYmlrZSUyMGN5Y2xpbmd8ZW58MXx8fHwxNzc0NDk3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Ciclismo',
    rating: 4.8,
    inStock: false,
  },
  {
    id: 8,
    name: 'Gafas de Natación Anti-Niebla',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1747494749385-c75103afc37d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2ltbWluZyUyMGdvZ2dsZXMlMjBwb29sfGVufDF8fHx8MTc3NDQ4NTY3N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Natación',
    rating: 4.3,
    inStock: true,
  },
];

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        toast.success('Cantidad actualizada en el carrito');
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success('Producto agregado al carrito');
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.info('Producto eliminado del carrito');
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-center" />

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-600">SportShop</h1>
                <p className="text-xs text-gray-500">Tu tienda deportiva</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
              <div className="relative">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsCartOpen(true)}
                  className="relative"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            ¡Ofertas Deportivas Increíbles!
          </h2>
          <p className="text-xl mb-6 opacity-90">
            Hasta 40% de descuento en equipamiento seleccionado
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            Ver Ofertas
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar productos deportivos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              No se encontraron productos que coincidan con tu búsqueda.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-gray-600">
              Mostrando {filteredProducts.length} productos
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">SportShop</h3>
              <p className="text-gray-400 text-sm">
                Tu tienda de confianza para todo el equipamiento deportivo.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categorías</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Calzado Deportivo</li>
                <li>Ropa Deportiva</li>
                <li>Equipamiento</li>
                <li>Accesorios</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ayuda</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Envíos</li>
                <li>Devoluciones</li>
                <li>Garantía</li>
                <li>Contacto</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Facebook</li>
                <li>Instagram</li>
                <li>Twitter</li>
                <li>YouTube</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 SportShop. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Shopping Cart Drawer */}
      <ShoppingCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}

export default App;
