import Link from "next/link";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-wood text-wood-light">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/images.jpg" // đặt file logo.png trong thư mục /public
                alt="BoardGame Store Logo"
                width={32} // tương ứng h-8 w-8
                height={32}
                className="rounded-lg"
              />
              <span className="text-xl font-bold">BoardGame Store</span>
            </div>
            <p className="text-wood-light/80 mb-4">
              Cửa hàng board game hàng đầu Việt Nam, mang đến những trải nghiệm
              giải trí tuyệt vời cho mọi gia đình.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-wood-light/80 hover:text-coral transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-wood-light/80 hover:text-coral transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-wood-light/80 hover:text-coral transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-wood-light/80 hover:text-coral transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-wood-light/80 hover:text-coral transition-colors">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-wood-light/80 hover:text-coral transition-colors">
                  Danh mục
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-wood-light/80 hover:text-coral transition-colors">
                  Về chúng tôi
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Danh mục</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-wood-light/80 hover:text-coral transition-colors">
                  Chiến thuật
                </a>
              </li>
              <li>
                <a href="#" className="text-wood-light/80 hover:text-coral transition-colors">
                  Gia đình
                </a>
              </li>
              <li>
                <a href="#" className="text-wood-light/80 hover:text-coral transition-colors">
                  Party Game
                </a>
              </li>
              <li>
                <a href="#" className="text-wood-light/80 hover:text-coral transition-colors">
                  Cổ điển
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-wood-light/80">
                <MapPin className="h-4 w-4" />
                <span>123 Đường ABC, Quận 1, TP.HCM</span>
              </li>
              <li className="flex items-center space-x-2 text-wood-light/80">
                <Phone className="h-4 w-4" />
                <span>0123 456 789</span>
              </li>
              <li className="flex items-center space-x-2 text-wood-light/80">
                <Mail className="h-4 w-4" />
                <span>info@boardgamestore.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-wood-light/20 mt-8 pt-8 text-center text-wood-light/60">
          <p>&copy; 2024 BoardGame Store. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;