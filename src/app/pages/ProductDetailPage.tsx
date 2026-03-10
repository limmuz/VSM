import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { useCart } from '../contexts/CartContext';
import { products } from '../data/products';
import svgPaths from '../../imports/svg-o0pu4cnz55';
import imgImage1 from 'figma:asset/392fbd6f46d844b848ca32cae78ac5da81cdecc4.png';
import { ArrowLeft, Heart } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="bg-[#fff6e9] min-h-screen flex items-center justify-center">
        <p className="text-[#4f2c1d] text-[20px]">Produto não encontrado</p>
      </div>
    );
  }

  const weights = [1, 2, 3, 4, 5];
  const totalPrice = product.price * selectedWeight;

  const handleAddToCart = () => {
    addToCart(product, selectedWeight);
    toast.success('Produto adicionado ao carrinho!');
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removido dos favoritos' : 'Adicionado aos favoritos');
  };

  return (
    <div className="bg-[#fff6e9] min-h-screen pb-[100px]">
      {/* Product Image */}
      <div className="relative">
        <div className="aspect-[412/328] relative w-full">
          <img
            alt={product.name}
            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
            src={imgImage1}
          />
        </div>
        <button
          onClick={() => navigate(-1)}
          className="absolute top-[50px] left-[22px] bg-[#fff6e9] rounded-full p-3 shadow-lg"
        >
          <ArrowLeft className="w-5 h-5 text-[#4f2c1d]" />
        </button>
      </div>

      {/* Product Info */}
      <div className="relative shrink-0 w-full">
        <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[12px] items-start justify-center px-[22px] py-[10px] relative w-full">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a65110] text-[12px] whitespace-nowrap">
                {product.category}
              </p>
              <div className="bg-[#fff6e9] content-stretch flex gap-[4px] items-center justify-center overflow-clip p-[5px] relative rounded-[100px] shrink-0">
                <div className="relative shrink-0 size-[10px]">
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 10 10"
                  >
                    <path
                      d={svgPaths.p9e49e00}
                      fill="var(--fill-0, #E6642F)"
                      id="Vector"
                    />
                  </svg>
                </div>
                <p className="font-['Newsreader:Regular',sans-serif] font-normal h-[6px] leading-[normal] relative shrink-0 text-[#e6642f] text-[10px] w-[15px]">
                  {product.rating}
                </p>
              </div>
            </div>

            <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4f2c1d] text-[24px]">
              {product.name}
            </p>

            <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#a65110] text-[16px]">
              {product.description}
            </p>

            <div className="bg-[#a65110] h-px shrink-0 w-full" />

            <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4f2c1d] text-[20px] whitespace-nowrap">
              Tamanho:
            </p>

            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 overflow-x-auto w-full pb-2">
              {weights.map((weight) => (
                <button
                  key={weight}
                  onClick={() => setSelectedWeight(weight)}
                  className={`relative rounded-[8px] shrink-0 transition-colors ${
                    selectedWeight === weight
                      ? 'bg-[#e6642f]'
                      : 'bg-transparent'
                  }`}
                >
                  <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit]">
                    <p
                      className={`font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-left whitespace-nowrap ${
                        selectedWeight === weight
                          ? 'text-[#fff6e9]'
                          : 'text-[#4f2c1d]'
                      }`}
                    >
                      {weight}Kg
                    </p>
                  </div>
                  {selectedWeight !== weight && (
                    <div
                      aria-hidden="true"
                      className="absolute border border-[#4f2c1d] border-solid inset-0 pointer-events-none rounded-[8px]"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="content-stretch flex items-end justify-between relative shrink-0 w-full gap-2">
              <div className="content-stretch flex flex-col gap-[8px] items-start leading-[normal] relative shrink-0">
                <p className="font-['Poppins:Regular',sans-serif] not-italic relative shrink-0 text-[#a65110] text-[12px]">
                  Total
                </p>
                <p className="font-['Newsreader:Bold',sans-serif] font-bold relative shrink-0 text-[#4f2c1d] text-[20px]">
                  R$ {totalPrice.toFixed(2)}
                </p>
              </div>
              <Button onClick={handleAddToCart}>Adicionar ao carrinho</Button>
              <button
                onClick={handleToggleFavorite}
                className="bg-[#e6642f] content-stretch flex items-center justify-center overflow-clip py-[8px] relative rounded-[100px] shrink-0 w-[36px] h-[36px] hover:opacity-90 transition-opacity"
              >
                <Heart
                  className={`w-[20px] h-[20px] ${
                    isFavorite ? 'fill-[#fff6e9] text-[#fff6e9]' : 'text-[#fff6e9]'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Navbar />
    </div>
  );
}
