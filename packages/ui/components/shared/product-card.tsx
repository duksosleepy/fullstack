import { Button } from '../../primitives/shadcn/button';
import { Card, CardContent, CardFooter, CardHeader } from '../../primitives/shadcn/card';
import { Badge } from '../../primitives/shadcn/badge';
import { ShoppingCart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Product {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { i18n, t } = useTranslation();
  const isVi = i18n.language === 'vi';

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product.id);
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={isVi ? product.name : product.nameEn || product.name}
            className="object-cover w-full h-full hover:scale-105 transition-transform"
          />
          {!product.inStock && (
            <Badge className="absolute top-2 right-2" variant="destructive">
              {t('store.outOfStock')}
            </Badge>
          )}
          {product.stock < 5 && product.inStock && (
            <Badge className="absolute top-2 right-2" variant="secondary">
              {t('store.lowStock')}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">
          {isVi ? product.name : product.nameEn || product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {isVi ? product.description : product.descriptionEn || product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">{formatPrice(product.price)}</span>
          <Badge variant="outline">{product.category}</Badge>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.inStock ? t('store.addToCart') : t('store.outOfStock')}
        </Button>
      </CardFooter>
    </Card>
  );
}
