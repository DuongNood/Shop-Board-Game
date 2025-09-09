"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Star,
  Users,
  Clock,
  ShoppingCart,
  Heart,
  Share2,
  Minus,
  Plus,
  Shield,
  Truck,
  RotateCcw
} from "lucide-react";

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock product data - in real app would fetch by ID
  const product = {
    id: "1",
    name: "Dragon Quest Adventures",
    price: 890000,
    originalPrice: 1200000,
    images: ["/game1.jpg", "/game1.jpg", "/game1.jpg"],
    rating: 4.8,
    reviewCount: 156,
    players: "2-4 người",
    playTime: "60-90 phút",
    age: "14+",
    category: "Chiến thuật",
    brand: "BoardGame Co.",
    isOnSale: true,
    inStock: true,
    stockCount: 15,
    description: "Dragon Quest Adventures là một board game chiến thuật hấp dẫn lấy cảm hứng từ thế giới fantasy. Người chơi sẽ vào vai những anh hùng dũng cảm, khám phá các vùng đất bí ẩn, chiến đấu với quái vật và hoàn thành những nhiệm vụ epic.",
    features: [
      "Hơn 100 thẻ bài và component chất lượng cao",
      "4 nhân vật anh hùng độc đáo với kỹ năng riêng",
      "Hệ thống combat đa dạng và thú vị",
      "Câu chuyện phong phú với nhiều ending",
      "Artwork đẹp mắt và chất lượng in ấn tuyệt vời"
    ],
    specifications: {
      "Thời gian chơi": "60-90 phút",
      "Số người chơi": "2-4 người",
      "Độ tuổi": "14+",
      "Nhà sản xuất": "BoardGame Co.",
      "Xuất xứ": "Nhật Bản",
      "Kích thước hộp": "30 x 30 x 8 cm",
      "Trọng lượng": "1.5 kg"
    }
  };

  const reviews = [
    {
      id: 1,
      author: "Nguyễn Văn A",
      rating: 5,
      date: "15/01/2024",
      comment: "Game rất hay, artwork đẹp và gameplay thú vị. Gia đình tôi rất thích!"
    },
    {
      id: 2,
      author: "Trần Thị B",
      rating: 4,
      date: "10/01/2024",
      comment: "Chất lượng tốt, giao hàng nhanh. Tuy nhiên hướng dẫn tiếng Anh hơi khó hiểu."
    },
    {
      id: 3,
      author: "Lê Minh C",
      rating: 5,
      date: "08/01/2024",
      comment: "Tuyệt vời! Đây là một trong những board game hay nhất tôi từng chơi."
    }
  ];

  return (
    <div className="min-h-screen bg-background">

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-6">
          <span>Trang chủ</span> / <span>Sản phẩm</span> / <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg shadow-[var(--shadow-card)]"
              />
              {product.isOnSale && (
                <Badge className="absolute top-4 left-4 bg-coral text-white">
                  Giảm {Math.round((1 - product.price / product.originalPrice!) * 100)}%
                </Badge>
              )}
            </div>

            <div className="flex gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded border-2 overflow-hidden ${selectedImage === index ? 'border-coral' : 'border-border'
                    }`}
                >
                  <img src={image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{product.category}</Badge>
              <Badge variant="outline">{product.brand}</Badge>
            </div>

            <h1 className="text-3xl font-bold mb-4 text-foreground">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                      }`}
                  />
                ))}
                <span className="ml-2 text-sm text-muted-foreground">
                  {product.rating} ({product.reviewCount} đánh giá)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{product.players}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{product.playTime}</span>
              </div>
              <div>
                <span>Độ tuổi: {product.age}</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-bold text-coral">
                  {product.price.toLocaleString('vi-VN')}đ
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {product.originalPrice.toLocaleString('vi-VN')}đ
                  </span>
                )}
              </div>

              <div className="text-sm text-muted-foreground">
                {product.inStock ? (
                  <span className="text-green-600">✓ Còn {product.stockCount} sản phẩm</span>
                ) : (
                  <span className="text-red-600">Hết hàng</span>
                )}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= product.stockCount}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button
                size="lg"
                className="flex-1 bg-coral hover:bg-coral/90 text-white"
                disabled={!product.inStock}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Thêm vào giỏ hàng
              </Button>
            </div>

            <div className="flex gap-2 mb-6">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4 mr-2" />
                Yêu thích
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Chia sẻ
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-secondary/30 rounded-lg">
              <div className="text-center">
                <Shield className="h-6 w-6 text-coral mx-auto mb-2" />
                <div className="text-xs">Bảo hành</div>
                <div className="text-xs text-muted-foreground">12 tháng</div>
              </div>
              <div className="text-center">
                <Truck className="h-6 w-6 text-mint mx-auto mb-2" />
                <div className="text-xs">Giao hàng</div>
                <div className="text-xs text-muted-foreground">1-3 ngày</div>
              </div>
              <div className="text-center">
                <RotateCcw className="h-6 w-6 text-wood mx-auto mb-2" />
                <div className="text-xs">Đổi trả</div>
                <div className="text-xs text-muted-foreground">7 ngày</div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Mô tả</TabsTrigger>
            <TabsTrigger value="specifications">Thông số</TabsTrigger>
            <TabsTrigger value="reviews">Đánh giá ({product.reviewCount})</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">{product.description}</p>
                <h3 className="font-semibold mb-3">Đặc điểm nổi bật:</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-coral mt-1">•</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between border-b pb-2">
                      <span className="font-medium">{key}:</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-medium">{review.author}</div>
                        <div className="text-sm text-muted-foreground">{review.date}</div>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < review.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ProductDetail;