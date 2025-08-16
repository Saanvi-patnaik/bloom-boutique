import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Heart, ShoppingCart, Search, Menu, Star, User, X } from 'lucide-react'
import './App.css'

// Import product images
import productHoodiePink from './assets/product_hoodie_pink.png'
import productPajamaSet from './assets/product_pajama_set.png'
import productCropTop from './assets/product_crop_top.png'
import productSweatshirtRose from './assets/product_sweatshirt_rose.png'
import heroLifestyle from './assets/hero_lifestyle.png'

function App() {
  const [cartItems, setCartItems] = useState([]) // Stores product objects
  const [wishlistItems, setWishlistItems] = useState([])
  const [showCart, setShowCart] = useState(false) // Controls cart overlay visibility

  const products = [
    {
      id: 1,
      name: "Cozy Bunny Hoodie",
      price: 45.99,
      originalPrice: 59.99,
      image: productHoodiePink,
      category: "Hoodies",
      rating: 4.8,
      reviews: 124,
      isNew: true,
      colors: ["Pink", "Lavender", "Cream"]
    },
    {
      id: 2,
      name: "Dreamy Polka Dot PJ Set",
      price: 32.99,
      originalPrice: 42.99,
      image: productPajamaSet,
      category: "Pajamas",
      rating: 4.9,
      reviews: 89,
      isNew: false,
      colors: ["Lavender", "Pink", "Mint"]
    },
    {
      id: 3,
      name: "Lace Trim Crop Top",
      price: 24.99,
      originalPrice: 34.99,
      image: productCropTop,
      category: "Tops",
      rating: 4.7,
      reviews: 156,
      isNew: true,
      colors: ["Cream", "Blush", "White"]
    },
    {
      id: 4,
      name: "Rose Gold Sweatshirt",
      price: 38.99,
      originalPrice: 48.99,
      image: productSweatshirtRose,
      category: "Sweatshirts",
      rating: 4.8,
      reviews: 203,
      isNew: false,
      colors: ["Rose Gold", "Champagne", "Pearl"]
    }
  ]

  const addToCart = (productId) => {
    const productToAdd = products.find(p => p.id === productId);
    if (productToAdd) {
      setCartItems(prev => {
        const existingItem = prev.find(item => item.id === productId);
        if (existingItem) {
          return prev.map(item => 
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          return [...prev, { ...productToAdd, quantity: 1 }];
        }
      });
    }
  };

  const toggleWishlist = (productId) => {
    setWishlistItems(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Navigation */}
      <nav className="navbar-glass sticky top-0 z-50 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="font-playfair text-2xl font-bold text-primary">
              Bloom Boutique
            </h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="font-poppins text-sm font-medium hover:text-primary transition-colors">Home</a>
            <a href="#" className="font-poppins text-sm font-medium hover:text-primary transition-colors">Hoodies</a>
            <a href="#" className="font-poppins text-sm font-medium hover:text-primary transition-colors">Pajamas</a>
            <a href="#" className="font-poppins text-sm font-medium hover:text-primary transition-colors">Tops</a>
            <a href="#" className="font-poppins text-sm font-medium hover:text-primary transition-colors">Sale</a>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm" className="relative" onClick={() => setShowCart(true)}>
              <ShoppingCart className="h-5 w-5" />
              {totalCartItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary">
                  {totalCartItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-pattern py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                New Collection ✨
              </Badge>
              <h2 className="font-playfair text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Where Style
                <span className="text-primary block">Blooms</span>
              </h2>
              <p className="font-inter text-lg text-gray-600 leading-relaxed">
                Discover our curated collection of trendy, comfortable clothing designed for the modern woman who loves to express her feminine style.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="btn-primary px-8 py-3 text-lg font-poppins">
                  Shop Now
                </Button>
                <Button variant="outline" className="px-8 py-3 text-lg font-poppins border-primary text-primary hover:bg-primary hover:text-white">
                  View Lookbook
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroLifestyle} 
                alt="Cozy lifestyle" 
                className="rounded-3xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-poppins text-sm font-medium">4.9/5 Rating</span>
                </div>
                <p className="font-inter text-xs text-gray-600 mt-1">From 1000+ happy customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="font-playfair text-4xl font-bold text-gray-800 mb-4">
              Trending Now
            </h3>
            <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked pieces that our community loves. From cozy hoodies to dreamy pajama sets.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="product-card card-hover border-0 overflow-hidden">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  {product.isNew && (
                    <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                      New
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`absolute top-3 right-3 rounded-full bg-white/80 hover:bg-white ${
                      wishlistItems.includes(product.id) ? 'text-red-500' : 'text-gray-600'
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                  >
                    <Heart className={`h-4 w-4 ${wishlistItems.includes(product.id) ? 'fill-current' : ''}`} />
                  </Button>
                </div>
                
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <Badge variant="secondary" className="text-xs">
                      {product.category}
                    </Badge>
                    <h4 className="font-poppins font-semibold text-gray-800">
                      {product.name}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                        ))}
                      </div>
                      <span className="font-inter text-xs text-gray-600">
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-poppins font-bold text-lg text-primary">
                        ${product.price}
                      </span>
                      <span className="font-inter text-sm text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="font-inter text-xs text-gray-600">Colors:</span>
                      {product.colors.slice(0, 3).map((color, index) => (
                        <div 
                          key={index}
                          className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                          style={{
                            backgroundColor: color === 'Pink' ? '#FFB6C1' : 
                                           color === 'Lavender' ? '#E6E6FA' :
                                           color === 'Cream' ? '#FFFDD0' :
                                           color === 'Rose Gold' ? '#E8B4B8' :
                                           color === 'Blush' ? '#FFC0CB' :
                                           color === 'Mint' ? '#98FB98' :
                                           color === 'White' ? '#FFFFFF' :
                                           color === 'Champagne' ? '#F7E7CE' :
                                           color === 'Pearl' ? '#EAE0C8' : '#FFB6C1'
                          }}
                        />
                      ))}
                    </div>
                    <Button 
                      className="w-full btn-primary mt-4"
                      onClick={() => addToCart(product.id)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="gradient-rose py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-playfair text-4xl font-bold text-white mb-4 text-shadow">
            Stay in the Loop
          </h3>
          <p className="font-inter text-lg text-white/90 mb-8">
            Get exclusive access to new collections, special offers, and styling tips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 font-inter"
            />
            <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-3 font-poppins font-medium">
              Subscribe
            </Button>
          </div>
          <p className="font-inter text-sm text-white/80 mt-4">
            Join 10,000+ fashion lovers. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 px-4 border-t border-pink-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-playfair text-xl font-bold text-primary mb-4">
                Bloom Boutique
              </h4>
              <p className="font-inter text-sm text-gray-600 leading-relaxed">
                Where style blooms. Curating trendy, comfortable clothing for the modern feminine spirit.
              </p>
            </div>
            <div>
              <h5 className="font-poppins font-semibold text-gray-800 mb-4">Shop</h5>
              <ul className="space-y-2 font-inter text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary transition-colors">Hoodies & Sweatshirts</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pajamas & Loungewear</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Trendy Tops</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Sale Items</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-poppins font-semibold text-gray-800 mb-4">Support</h5>
              <ul className="space-y-2 font-inter text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-poppins font-semibold text-gray-800 mb-4">Connect</h5>
              <ul className="space-y-2 font-inter text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pinterest</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Newsletter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-pink-100 mt-8 pt-8 text-center">
            <p className="font-inter text-sm text-gray-600">
              © 2024 Bloom Boutique. All rights reserved. Made with 💕 for fashion lovers.
            </p>
          </div>
        </div>
      </footer>

      {/* Cart Overlay */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full shadow-lg p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-playfair text-2xl font-bold text-gray-800">Your Cart</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowCart(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            {cartItems.length === 0 ? (
              <p className="font-inter text-gray-600">Your cart is empty.</p>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md border border-gray-200" />
                    <div className="flex-1">
                      <h4 className="font-poppins font-medium text-gray-800">{item.name}</h4>
                      <p className="font-inter text-sm text-gray-600">Quantity: {item.quantity}</p>
                      <p className="font-poppins font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cartItems.length > 0 && (
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-poppins text-lg font-bold">Subtotal:</span>
                  <span className="font-poppins text-lg font-bold text-primary">${cartSubtotal}</span>
                </div>
                <Button className="w-full btn-primary py-3 text-lg font-poppins">
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
