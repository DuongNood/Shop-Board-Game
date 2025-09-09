"use client";

import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FeaturedProducts = () => {
  const featuredProducts = [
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
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Sản phẩm nổi bật
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Những board game được yêu thích nhất tại cửa hàng của chúng tôi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="border-coral text-coral hover:bg-coral hover:text-white">
            Xem tất cả sản phẩm
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;