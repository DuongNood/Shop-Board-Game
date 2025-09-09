import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, Clock, Star } from "lucide-react";

const Categories = () => {
  const categories = [
    {
      id: "strategy",
      name: "Chiến thuật",
      description: "Những trò chơi đòi hỏi tư duy chiến thuật và lập kế hoạch",
      image: "/game1.jpg",
      count: 120,
      difficulty: "Nâng cao",
      avgTime: "60-120 phút",
      featured: ["Catan", "Ticket to Ride", "Azul"]
    },
    {
      id: "family",
      name: "Gia đình",
      description: "Trò chơi thích hợp cho mọi lứa tuổi, dễ học và vui nhộn",
      image: "/game2.jpg",
      count: 85,
      difficulty: "Dễ",
      avgTime: "30-60 phút",
      featured: ["Monopoly", "UNO", "Exploding Kittens"]
    },
    {
      id: "party",
      name: "Party Game",
      description: "Trò chơi nhóm đông, tạo không khí vui vẻ trong tiệc tùng",
      image: "/game2.jpg",
      count: 60,
      difficulty: "Dễ",
      avgTime: "15-45 phút",
      featured: ["Codenames", "Wavelength", "Just One"]
    },
    {
      id: "classic",
      name: "Cổ điển",
      description: "Những trò chơi kinh điển được yêu thích qua nhiều thế hệ",
      image: "/game3.jpg",
      count: 45,
      difficulty: "Trung bình",
      avgTime: "30-180 phút",
      featured: ["Chess", "Checkers", "Backgammon"]
    },
    {
      id: "cooperative",
      name: "Hợp tác",
      description: "Trò chơi mà người chơi cùng làm việc để đạt mục tiêu chung",
      image: "/game1.jpg",
      count: 35,
      difficulty: "Trung bình",
      avgTime: "45-90 phút",
      featured: ["Pandemic", "Forbidden Island", "Ghost Stories"]
    },
    {
      id: "card",
      name: "Thẻ bài",
      description: "Trò chơi sử dụng bộ bài làm thành phần chính",
      image: "/game2.jpg",
      count: 90,
      difficulty: "Dễ-Trung bình",
      avgTime: "20-60 phút",
      featured: ["Love Letter", "7 Wonders", "Splendor"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Page Header */}
      <section className="bg-gradient-to-r from-mint/10 to-coral/10 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
            Danh mục sản phẩm
          </h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto">
            Khám phá các thể loại board game phong phú, từ chiến thuật đến giải trí gia đình
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-12">
        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Card key={category.id} className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Badge className="absolute top-4 right-4 bg-coral text-white">
                  {category.count} sản phẩm
                </Badge>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                </div>
              </div>

              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {category.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Độ khó:</span>
                    <Badge variant="outline">{category.difficulty}</Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      Thời gian:
                    </span>
                    <span className="font-medium">{category.avgTime}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2 text-muted-foreground">
                    Trò chơi nổi bật:
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {category.featured.map((game, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {game}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  className="w-full group-hover:bg-coral group-hover:text-white transition-colors"
                  variant="outline"
                >
                  Xem sản phẩm
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popular Stats */}
        <section className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-8 text-foreground">Thống kê danh mục</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coral/10 mb-4">
                <Star className="h-8 w-8 text-coral" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">4.8/5</div>
              <div className="text-muted-foreground">Đánh giá trung bình</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mint/10 mb-4">
                <Users className="h-8 w-8 text-mint" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">2-8</div>
              <div className="text-muted-foreground">Số người chơi</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-wood/10 mb-4">
                <Clock className="h-8 w-8 text-wood" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">45</div>
              <div className="text-muted-foreground">Phút chơi trung bình</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Categories;