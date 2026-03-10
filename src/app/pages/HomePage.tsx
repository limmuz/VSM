import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from '../../imports/svg-25r1it8uc5';
import imgImage1 from 'figma:asset/aa855dafaa910357621f37fdcb119d0e3f1a7acd.png';
import imgImage2 from 'figma:asset/44dcecde7e996e716e475fff4bc4db79e4670ced.png';
import imgImage3 from 'figma:asset/49623eb1c146afd03fbc8ff72d0919cfa3167847.png';
import { Navbar } from '../components/Navbar';
import { products } from '../data/products';
import { MapPin, Bell } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', 'Bolo', 'Choco', 'Cupcake', 'Donut'];

  const filteredProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#fff6e9] min-h-screen pb-[100px]">
      {/* Header */}
      <div className="bg-[#4f2c1d] content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[13px] pt-[70px] px-[22px] rounded-bl-[16px] rounded-br-[16px] shadow-[0px_0px_12px_0px_rgba(79,44,29,0.16)]">
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a65110] text-[12px] whitespace-nowrap">
            Localização
          </p>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
              <MapPin className="w-[15px] h-[20px] text-[#fff6e9]" />
              <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fff6e9] text-[16px] whitespace-nowrap">
                São Paulo, Brasil
              </p>
            </div>
            <div className="bg-[#a65110] content-stretch flex items-center justify-center overflow-clip p-[7px] relative rounded-[4px] shrink-0">
              <Bell className="w-[14px] h-[16px] text-[#fff6e9]" />
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-[#fff6e9] h-[30px] relative rounded-[4px] shrink-0 w-full cursor-pointer" onClick={() => navigate('/search')}>
          <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[10px] items-center px-[8px] py-[10px] relative size-full">
              <div className="relative shrink-0 size-[14px]">
                <svg
                  className="absolute block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    clipRule="evenodd"
                    d={svgPaths.p2b3bdf00}
                    fill="var(--fill-0, #A65110)"
                    fillRule="evenodd"
                  />
                </svg>
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a65110] text-[12px] whitespace-nowrap">
                Pesquisar
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel - Ofertas */}
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pl-[22px] mt-[12px]">
        <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-black whitespace-nowrap">
          Ofertas
        </p>
        <div className="content-stretch flex gap-[10px] items-center overflow-x-auto overflow-y-clip relative w-full pb-2">
          <div className="bg-[#fff6e9] h-[166px] relative rounded-[8px] shrink-0 w-[305px]">
            <div className="overflow-clip relative rounded-[inherit] size-full">
              <div className="absolute left-[146px] pointer-events-none rounded-[111px] size-[222px] top-[-10px]">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover rounded-[111px] size-full"
                  src={imgImage1}
                />
                <div
                  aria-hidden="true"
                  className="absolute border border-[#4f2c1d] border-solid inset-0 rounded-[111px]"
                />
              </div>
              <div className="absolute font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] left-[13px] text-[#4f2c1d] text-[0px] top-[31px] whitespace-nowrap">
                <p className="mb-0 text-[10px]">Especiais</p>
                <p className="text-[16px]">Chocolatudos</p>
              </div>
              <div
                className="absolute bg-[#e6642f] content-stretch cursor-pointer flex items-center justify-center left-[13px] overflow-clip px-[16px] py-[8px] rounded-[100px] top-[103px]"
                onClick={() => navigate('/products/1')}
              >
                <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fff6e9] text-[16px] whitespace-nowrap">
                  Ver
                </p>
              </div>
              <p className="absolute font-['Newsreader:Regular',sans-serif] font-normal leading-[0] left-[13px] text-[#e6642f] text-[0px] top-[71px] whitespace-nowrap">
                <span className="leading-[normal] text-[16px]">OFF </span>
                <span className="leading-[normal] text-[16px]">60</span>
                <span className="leading-[normal] text-[5px]">%</span>
              </p>
            </div>
            <div
              aria-hidden="true"
              className="absolute border border-[#4f2c1d] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
          </div>

          <div className="bg-[#fff6e9] h-[166px] relative rounded-[8px] shrink-0 w-[305px]">
            <div className="overflow-clip relative rounded-[inherit] size-full">
              <div className="absolute left-[139px] pointer-events-none rounded-[101px] size-[209px] top-[-18px]">
                <div className="absolute inset-0 overflow-hidden rounded-[101px]">
                  <img
                    alt=""
                    className="absolute h-[100.08%] left-[-29.7%] max-w-none top-[-0.04%] w-[150%]"
                    src={imgImage2}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute border border-[#4f2c1d] border-solid inset-0 rounded-[101px]"
                />
              </div>
              <div className="absolute font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] left-[13px] text-[#4f2c1d] text-[0px] top-[31px] whitespace-nowrap">
                <p className="mb-0 text-[10px]">Especiais</p>
                <p className="text-[16px]">Frutudos</p>
              </div>
              <div
                className="absolute bg-[#e6642f] content-stretch cursor-pointer flex items-center justify-center left-[13px] overflow-clip px-[16px] py-[8px] rounded-[100px] top-[103px]"
                onClick={() => navigate('/products/2')}
              >
                <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fff6e9] text-[16px] whitespace-nowrap">
                  Ver
                </p>
              </div>
              <p className="absolute font-['Newsreader:Regular',sans-serif] font-normal leading-[0] left-[13px] text-[#e6642f] text-[0px] top-[71px] whitespace-nowrap">
                <span className="leading-[normal] text-[16px]">OFF </span>
                <span className="leading-[normal] text-[16px]">60</span>
                <span className="leading-[normal] text-[5px]">%</span>
              </p>
            </div>
            <div
              aria-hidden="true"
              className="absolute border border-[#4f2c1d] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-stretch flex flex-col gap-[12px] items-center overflow-clip px-[22px] py-[12px]">
        {/* Categories */}
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full">
          <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-black whitespace-nowrap">
            Categorias
          </p>
          <div className="content-stretch flex gap-[10px] items-center overflow-x-auto overflow-y-clip relative shrink-0 w-full pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-[100px] shrink-0 px-[16px] py-[8px] transition-colors ${
                  selectedCategory === category
                    ? 'bg-[#e6642f]'
                    : 'bg-transparent border border-[#4f2c1d]'
                }`}
              >
                <p
                  className={`font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] text-[14px] whitespace-nowrap ${
                    selectedCategory === category
                      ? 'text-[#fff6e9]'
                      : 'text-[#4f2c1d]'
                  }`}
                >
                  {category}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full">
          <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-black whitespace-nowrap">
            Só os melhores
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
        </div>
      </div>

      <Navbar />
    </div>
  );
}
