import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Users,
  Trophy,
  Truck,
  Shield,
  Headphones,
  MapPin,
  Mail,
  Phone,
  Clock
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Đam mê Board Game",
      description: "Chúng tôi là những người yêu thích board game và hiểu rõ nhu cầu của cộng đồng"
    },
    {
      icon: Shield,
      title: "Chất lượng đảm bảo",
      description: "Tất cả sản phẩm đều chính hãng, có bảo hành và được kiểm tra kỹ lưỡng"
    },
    {
      icon: Truck,
      title: "Giao hàng nhanh",
      description: "Giao hàng toàn quốc trong 1-3 ngày, đóng gói cẩn thận và an toàn"
    },
    {
      icon: Headphones,
      title: "Hỗ trợ 24/7",
      description: "Đội ngũ tư vấn chuyên nghiệp sẵn sàng hỗ trợ bạn mọi lúc mọi nơi"
    }
  ];

  const stats = [
    { number: "500+", label: "Board Games", icon: Trophy },
    { number: "10,000+", label: "Khách hàng", icon: Users },
    { number: "5", label: "Năm kinh nghiệm", icon: Clock },
    { number: "4.9/5", label: "Đánh giá", icon: Heart }
  ];

  const team = [
    {
      name: "Nguyễn Văn An",
      role: "Founder & CEO",
      description: "15 năm kinh nghiệm trong ngành board game, đam mê chia sẻ niềm vui chơi game"
    },
    {
      name: "Trần Thị Bình",
      role: "Head of Sales",
      description: "Chuyên gia tư vấn board game, hiểu rõ nhu cầu từng độ tuổi và sở thích"
    },
    {
      name: "Lê Minh Cường",
      role: "Product Manager",
      description: "Chịu trách nhiệm tìm kiếm và nhập khẩu những board game hot nhất thế giới"
    }
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-coral/10 to-mint/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Về BoardGame Store
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Chúng tôi là cửa hàng board game hàng đầu Việt Nam, với sứ mệnh mang đến
            những trải nghiệm giải trí tuyệt vời cho mọi gia đình và bạn bè thông qua
            thế giới board game phong phú và đa dạng.
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-12">
        {/* Our Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Câu chuyện của chúng tôi
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  BoardGame Store được thành lập năm 2019 bởi nhóm bạn trẻ đam mê board game.
                  Chúng tôi nhận thấy tại Việt Nam, việc tiếp cận các board game chất lượng
                  cao còn nhiều khó khăn.
                </p>
                <p>
                  Với mong muốn phổ biến văn hóa chơi board game và tạo ra những khoảnh khắc
                  gắn kết ý nghĩa cho mọi gia đình, chúng tôi đã xây dựng một cửa hàng
                  chuyên nghiệp với hơn 500+ sản phẩm từ khắp nơi trên thế giới.
                </p>
                <p>
                  Ngày hôm nay, BoardGame Store tự hao là địa chỉ tin cậy của hơn 10,000
                  khách hàng trên toàn quốc, với cam kết mang đến sản phẩm chính hãng
                  và dịch vụ tốt nhất.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-6 border-0 shadow-[var(--shadow-card)]">
                  <CardContent className="p-0">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-coral/10 mb-4">
                      <stat.icon className="h-6 w-6 text-coral" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Tại sao chọn chúng tôi?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-coral/10 to-mint/10 mb-4">
                    <feature.icon className="h-8 w-8 text-coral" />
                  </div>
                  <h3 className="font-semibold mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Đội ngũ của chúng tôi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-[var(--shadow-card)]">
                <CardContent className="p-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-coral to-mint mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-1 text-foreground">
                    {member.name}
                  </h3>
                  <Badge variant="secondary" className="mb-3">
                    {member.role}
                  </Badge>
                  <p className="text-sm text-muted-foreground">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-gradient-to-r from-wood-light to-secondary rounded-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
            Liên hệ với chúng tôi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-coral/10 mb-4">
                <MapPin className="h-6 w-6 text-coral" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Địa chỉ</h3>
              <p className="text-muted-foreground">
                123 Đường ABC, Quận 1<br />
                TP. Hồ Chí Minh
              </p>
            </div>

            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-mint/10 mb-4">
                <Phone className="h-6 w-6 text-mint" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Điện thoại</h3>
              <p className="text-muted-foreground">
                Hotline: 0123 456 789<br />
                Tư vấn: 0987 654 321
              </p>
            </div>

            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-wood/10 mb-4">
                <Mail className="h-6 w-6 text-wood" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Email</h3>
              <p className="text-muted-foreground">
                info@boardgamestore.vn<br />
                support@boardgamestore.vn
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button size="lg" className="bg-coral hover:bg-coral/90 text-white">
              Gửi tin nhắn cho chúng tôi
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;