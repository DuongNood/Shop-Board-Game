"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Gamepad2, Users, Trophy } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/hero-boardgames.jpg"
          alt="Board Games Collection"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
            Khám phá thế giới
            <span className="block bg-gradient-to-r from-coral to-mint bg-clip-text text-transparent">
              Board Game
            </span>
            tuyệt vời
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Tìm kiếm những trò chơi board game thú vị nhất để tận hưởng những giờ phút
            vui vẻ cùng gia đình và bạn bè. Từ chiến thuật đến giải trí, chúng tôi có tất cả!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="bg-coral hover:bg-coral/90 text-white group">
              Mua sắm ngay
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-mint text-mint hover:bg-mint hover:text-white">
              Xem danh mục
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-coral/10 mb-2">
                <Gamepad2 className="h-6 w-6 text-coral" />
              </div>
              <div className="text-2xl font-bold text-foreground">500+</div>
              <div className="text-sm text-muted-foreground">Board Games</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-mint/10 mb-2">
                <Users className="h-6 w-6 text-mint" />
              </div>
              <div className="text-2xl font-bold text-foreground">10k+</div>
              <div className="text-sm text-muted-foreground">Khách hàng</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-wood/10 mb-2">
                <Trophy className="h-6 w-6 text-wood" />
              </div>
              <div className="text-2xl font-bold text-foreground">4.9</div>
              <div className="text-sm text-muted-foreground">Đánh giá</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;