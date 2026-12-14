import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { ProductService } from '@/api/services';
import { createSlug } from '@/lib/utils';
import { displayProductName } from "@/lib/brands"

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  netPrice?: number;
  promoPrice?: number;
  originalPrice?: number;
  image: string;
  brand: string;
  inStock: boolean;
  isOnSale?: boolean;
  rating?: number;
  reviews?: number;
  BXGY?: any;
  quantity_available?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  image,
  brand,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Quotation-only store (14 Dec 2026): cards show no price, sale or stock.

  const slug = createSlug(name);

  const handleProductClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    try {
      const productData = await ProductService.getProductById(id, 'brand,category,photos');
      navigate(`/product/${slug}`, { state: { productData, productId: id } });
    } catch (error) {
      console.error('Error fetching product:', error);
      toast({
        title: 'Error',
        description: 'Failed to load product details',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    // overflow-hidden so the image well and the quotation bar, both of which run
    // edge to edge, clip to the rounded corners instead of squaring them off.
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-fg/[0.04] transition hover:ring-brand-300/60">
      {isLoading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-card/75">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-brand-700" />
        </div>
      )}

      <Link to={`/product/${slug}`} onClick={handleProductClick} className="relative block">
        <div className="m-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-well p-3">
          <img src={image} alt={displayProductName(name)} loading="lazy" width={320} height={240} className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
        </div>

      </Link>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">

        <Link to={`/product/${slug}`} onClick={handleProductClick}>
          <h3 className="mb-2 line-clamp-2 min-h-[40px] text-[14px] leading-[20px] text-ink transition-colors hover:text-link">
            {displayProductName(name)}
          </h3>
        </Link>

        {/* Only a real brand name: an unresolved id or the old "Hamtos"
            placeholder would label the product with the wrong maker. */}
        {brand && !/^\d+$/.test(brand) && brand !== "Hamtos" && (
          <span className="mb-2 inline-block self-start rounded-full bg-brand-700/15 px-2 py-0.5 text-[11px] text-ink-body">
            {brand}
          </span>
        )}

        <Link
          to={`/get-quote?source=ask-for-product&productName=${encodeURIComponent(name)}`}
          className="-mx-4 -mb-4 mt-auto block border-t border-line py-3 text-center text-[13px] font-semibold text-link transition-colors hover:bg-fg/[0.04]"
        >
          Ask for Quotation
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
