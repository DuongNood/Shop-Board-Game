import ProductDetail from "@/app/product/[id]/ProductDetail";

interface ProductPageProps {
    params: {
        id: string;
    };
}

export default function ProductPage({ params }: ProductPageProps) {
    return <ProductDetail />;
}
