import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Navbar } from '../components/Navbar';
import { products } from '../data/products';
import { ArrowLeft, Search } from 'lucide-react';
import svgPaths from '../../imports/svg-25r1it8uc5';
import imgImage3 from 'figma:asset/49623eb1c146afd03fbc8ff72d0919cfa3167847.png';

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#fff6e9] min-h-screen pb-[100px]">
      {/* Header */}
      <div className="bg-[#4f2c1d] content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[13px] pt-[70px] px-[22px] rounded-bl-[16px] rounded-br-[16px] shadow-[0px_0px_12px_0px_rgba(79,44,29,0.16)]">
        <div className="flex items-center gap-3 w-full">
          <button onClick={() => navigate(-1)} className="text-[#fff6e9]">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] text-[#fff6e9] text-[24px]">
            Buscar
          </h1>
        </div>

        {/* Search Input */}
        <div className="bg-[#fff6e9] min-h-[50px] relative rounded-[8px] shrink-0 w-full">
          <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
            <div className="ml-3">
              <Search className="w-5 h-5 text-[#a65110]" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar produtos..."
              autoFocus
              className="w-full h-full px-[12px] bg-transparent font-['Poppins:Regular',sans-serif] text-[14px] text-[#4f2c1d] placeholder:text-[#a65110] outline-none"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute border-2 border-[#4f2c1d] border-solid inset-0 pointer-events-none rounded-[8px]"
          />
        </div>
      </div>

      <div className="px-[22px] py-[20px]">
        {searchQuery === '' ? (
          <p className="text-center text-[#a65110] py-10 font-['Poppins:Regular',sans-serif] text-[14px]">
            Digite para buscar produtos
          </p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center text-[#a65110] py-10 font-['Poppins:Regular',sans-serif] text-[14px]">
            Nenhum produto encontrado
          </p>
        ) : (
          <>
            <p className="font-['Newsreader:Regular',sans-serif] text-[#4f2c1d] text-[16px] mb-4">
              {filteredProducts.length} produto(s) encontrado(s)
            </p>
            <div className="gap-x-[8px] gap-y-[8px] grid grid-cols-2 w-full">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="content-stretch flex flex-col items-center justify-between overflow-clip relative rounded-[8px] cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-[135/102] relative rounded-[8px] shrink-0 w-full">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
                      <img
                        alt={product.name}
                        className="absolute h-[160.78%] left-[-0.06%] max-w-none top-[-21.57%] w-[100.12%]"
                        src={imgImage3}
                      />
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <div className="overflow-clip rounded-[inherit] size-full">
                      <div className="content-stretch flex flex-col gap-[11px] items-start px-[12px] py-[7px] relative w-full">
                        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                          <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#4f2c1d] text-[0px] whitespace-nowrap">
                            <span className="leading-[normal] text-[16px]">
                              R$ {product.price.toFixed(2)}
                            </span>
                            <span className="leading-[normal] text-[10px]">/kg</span>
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
                                />
                              </svg>
                            </div>
                            <p className="font-['Newsreader:Regular',sans-serif] font-normal h-[6px] leading-[normal] relative shrink-0 text-[#e6642f] text-[10px] w-[15px]">
                              {product.rating}
                            </p>
                          </div>
                        </div>
                        <p className="font-['Newsreader:Regular',sans-serif] font-normal h-[29px] leading-[normal] overflow-hidden relative shrink-0 text-[#4f2c1d] text-[14px] text-ellipsis w-full">
                          {product.name}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <Navbar />
    </div>
  );
}
