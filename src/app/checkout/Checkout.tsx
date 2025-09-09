"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CreditCard, Truck, MapPin, Phone } from "lucide-react";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Mock order data
  const orderItems: OrderItem[] = [
    { id: 1, name: "Azul", price: 850000, quantity: 1 },
    { id: 2, name: "Ticket to Ride", price: 1200000, quantity: 2 },
    { id: 3, name: "Catan", price: 950000, quantity: 1 }
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = shippingMethod === "express" ? 100000 : (subtotal > 1000000 ? 0 : 50000);
  const total = subtotal + shippingCost;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      alert("Vui lòng đồng ý với điều khoản và điều kiện");
      return;
    }
    // Handle checkout logic here
    alert("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại BoardGame Store.");
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/cart">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Quay lại giỏ hàng
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Thanh toán</h1>
            <p className="text-muted-foreground">Hoàn tất đơn hàng của bạn</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Shipping Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Thông tin giao hàng
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Họ</Label>
                      <Input id="firstName" placeholder="Nhập họ" required />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Tên</Label>
                      <Input id="lastName" placeholder="Nhập tên" required />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="email@example.com" required />
                  </div>

                  <div>
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input id="phone" placeholder="0123456789" required />
                  </div>

                  <div>
                    <Label htmlFor="address">Địa chỉ</Label>
                    <Input id="address" placeholder="Số nhà, tên đường" required />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">Thành phố</Label>
                      <Input id="city" placeholder="TP. Hồ Chí Minh" required />
                    </div>
                    <div>
                      <Label htmlFor="district">Quận/Huyện</Label>
                      <Input id="district" placeholder="Quận 1" required />
                    </div>
                    <div>
                      <Label htmlFor="ward">Phường/Xã</Label>
                      <Input id="ward" placeholder="Phường Bến Nghé" required />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Phương thức giao hàng
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="standard" id="standard" />
                      <div className="flex-1">
                        <Label htmlFor="standard" className="font-medium">
                          Giao hàng tiêu chuẩn (3-5 ngày)
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          {subtotal > 1000000 ? "Miễn phí" : "50.000₫"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="express" id="express" />
                      <div className="flex-1">
                        <Label htmlFor="express" className="font-medium">
                          Giao hàng nhanh (1-2 ngày)
                        </Label>
                        <p className="text-sm text-muted-foreground">100.000₫</p>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Phương thức thanh toán
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="cod" id="cod" />
                      <div className="flex-1">
                        <Label htmlFor="cod" className="font-medium">
                          Thanh toán khi nhận hàng (COD)
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Thanh toán bằng tiền mặt khi nhận hàng
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="bank" id="bank" />
                      <div className="flex-1">
                        <Label htmlFor="bank" className="font-medium">
                          Chuyển khoản ngân hàng
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Chuyển khoản qua Internet Banking
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="card" id="card" />
                      <div className="flex-1">
                        <Label htmlFor="card" className="font-medium">
                          Thẻ tín dụng/ghi nợ
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Visa, Mastercard, JCB
                        </p>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Terms */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={agreeTerms}
                      onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                    />
                    <div className="text-sm">
                      <Label htmlFor="terms">
                        Tôi đồng ý với{" "}
                        <Link href="/terms" className="text-coral hover:underline">
                          điều khoản và điều kiện
                        </Link>{" "}
                        và{" "}
                        <Link href="/privacy" className="text-coral hover:underline">
                          chính sách bảo mật
                        </Link>
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" className="w-full" size="lg" disabled={!agreeTerms}>
                Hoàn tất đặt hàng - {formatPrice(total)}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Đơn hàng của bạn</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <div className="flex-1">
                      <span className="font-medium">{item.name}</span>
                      <Badge variant="secondary" className="ml-2">
                        x{item.quantity}
                      </Badge>
                    </div>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}

                <Separator />

                <div className="flex justify-between">
                  <span>Tạm tính:</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Phí vận chuyển:</span>
                  <span className={shippingCost === 0 ? "text-green-600" : ""}>
                    {shippingCost === 0 ? "Miễn phí" : formatPrice(shippingCost)}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Tổng cộng:</span>
                  <span className="text-coral">{formatPrice(total)}</span>
                </div>

                <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>Hotline: 1900 1234</span>
                  </div>
                  <p>Bạn cần hỗ trợ? Liên hệ với chúng tôi 24/7</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;