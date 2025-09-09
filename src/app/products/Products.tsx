"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List } from "lucide-react";

const Products = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const products = [
    {
      id: "1",
      name: "Dragon Quest Adventures",
      price: 890000,
      originalPrice: 1200000,
      image: "/game1.jpg",
      rating: 4.8,
      players: "2-4",
      playTime: "60-90 phút",
      category: "Chiến thuật",
      isOnSale: true,
    },
    {
      id: "2",
      name: "Family Fun Party",
      price: 450000,
      image: "/game2.jpg",
      rating: 4.6,
      players: "3-8",
      playTime: "30-45 phút",
      category: "Gia đình",
      isOnSale: false,
    },
    {
      id: "3",
      name: "Chess Master Set",
      price: 1200000,
      image: "/game3.jpg",
      rating: 4.9,
      players: "2",
      playTime: "30-180 phút",
      category: "Cổ điển",
      isOnSale: false,
    },
    {
      id: "4",
      name: "Monopoly Deluxe Edition",
      price: 650000,
      image: "/game2.jpg",
      rating: 4.5,
      players: "2-6",
      playTime: "60-120 phút",
      category: "Gia đình",
      isOnSale: false,
    },
    {
      id: "5",
      name: "Catan Expansion",
      price: 750000,
      originalPrice: 900000,
      image: "/game1.jpg",
      rating: 4.7,
      players: "3-4",
      playTime: "90 phút",
      category: "Chiến thuật",
      isOnSale: true,
    },
    {
      id: "6",
      name: "UNO Premium",
      price: 150000,
      image: "/game2.jpg",
      rating: 4.3,
      players: "2-10",
      playTime: "15-30 phút",
      category: "Party",
      isOnSale: false,
    },
    {
      id: "8",
      name: "Dragon Quest Adventures",
      price: 890000,
      originalPrice: 1200000,
      image: "/game1.jpg",
      rating: 4.8,
      players: "2-4",
      playTime: "60-90 phút",
      category: "Chiến thuật",
      isOnSale: true,
    }
  ];

  const categories = [
    { value: 'all', label: 'Tất cả' },
    { value: 'Chiến thuật', label: 'Chiến thuật' },
    { value: 'Gia đình', label: 'Gia đình' },
    { value: 'Party', label: 'Party Game' },
    { value: 'Cổ điển', label: 'Cổ điển' },
  ];

  const filteredProducts = products.filter(product =>
    selectedCategory === 'all' || product.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-background">

      {/* Page Header */}
      <section className="bg-gradient-to-r from-coral/10 to-mint/10 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
            Tất cả sản phẩm
          </h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto">
            Khám phá bộ sưu tập board game phong phú với hơn 500+ sản phẩm chất lượng
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 p-6 bg-card rounded-lg shadow-[var(--shadow-card)]">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Tìm kiếm board game..."
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sắp xếp theo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Tên A-Z</SelectItem>
                <SelectItem value="price-low">Giá thấp đến cao</SelectItem>
                <SelectItem value="price-high">Giá cao đến thấp</SelectItem>
                <SelectItem value="rating">Đánh giá cao nhất</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Hiển thị</span>
            <Badge variant="secondary">{filteredProducts.length}</Badge>
            <span className="text-muted-foreground">sản phẩm</span>
          </div>

          {selectedCategory !== 'all' && (
            <Badge variant="outline" className="text-coral border-coral">
              {categories.find(c => c.value === selectedCategory)?.label}
            </Badge>
          )}
        </div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${viewMode === 'grid'
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          : 'grid-cols-1'
          }`}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-coral text-coral hover:bg-coral hover:text-white">
            Xem thêm sản phẩm
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Products;