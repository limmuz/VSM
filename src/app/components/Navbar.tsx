import { useNavigate, useLocation } from 'react-router';
import svgPaths from '../../imports/svg-25r1it8uc5';
import { useCart } from '../contexts/CartContext';

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { itemCount } = useCart();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-[22px] left-1/2 -translate-x-1/2 w-[calc(100%-44px)] max-w-[368px] bg-[#4f2c1d] rounded-[12px] p-[16px] shadow-lg z-50">
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
        <button
          onClick={() => navigate('/home')}
          className={`relative shrink-0 size-[22px] transition-opacity ${
            isActive('/home') ? 'opacity-100' : 'opacity-60'
          }`}
        >
          <svg
            className="absolute block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 21.9998 21.9998"
          >
            <path
              d={svgPaths.p13d0d880}
              fill="var(--fill-0, #FFF6E9)"
              id="Vector (Stroke)"
            />
          </svg>
        </button>
        <button
          onClick={() => navigate('/search')}
          className={`relative shrink-0 size-[19.586px] transition-opacity ${
            isActive('/search') ? 'opacity-100' : 'opacity-60'
          }`}
        >
          <svg
            className="absolute block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 19.5858 19.5858"
          >
            <path
              d={svgPaths.p38314500}
              fill="var(--fill-0, #FFF6E9)"
              id="Vector"
            />
          </svg>
        </button>
        <button
          onClick={() => navigate('/cart')}
          className={`relative shrink-0 size-[20px] transition-opacity ${
            isActive('/cart') ? 'opacity-100' : 'opacity-60'
          }`}
        >
          <svg
            className="absolute block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 20 20"
          >
            <path
              d={svgPaths.p309b7880}
              fill="var(--fill-0, #FFF6E9)"
              id="Vector"
            />
          </svg>
          {itemCount > 0 && (
            <div className="absolute -top-1 -right-1 bg-[#e6642f] rounded-full w-4 h-4 flex items-center justify-center">
              <span className="text-[#fff6e9] text-[10px] font-['Poppins:Regular',sans-serif]">
                {itemCount}
              </span>
            </div>
          )}
        </button>
        <button
          onClick={() => navigate('/profile')}
          className={`relative shrink-0 size-[21.5px] transition-opacity ${
            isActive('/profile') ? 'opacity-100' : 'opacity-60'
          }`}
        >
          <svg
            className="absolute block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 21.5 21.5"
          >
            <g id="Group">
              <path
                d={svgPaths.pd5b5b00}
                fill="var(--fill-0, #FFF6E9)"
                id="Vector (Stroke)"
              />
              <path
                d={svgPaths.p82bc4f0}
                fill="var(--fill-0, #FFF6E9)"
                id="Vector (Stroke)_2"
              />
            </g>
          </svg>
        </button>
      </div>
    </div>
  );
}
