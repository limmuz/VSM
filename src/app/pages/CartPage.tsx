import { useNavigate } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { useCart } from '../contexts/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';
import { toast } from 'sonner';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Seu carrinho está vazio');
      return;
    }

    // Simular checkout
    const order = {
      id: Date.now().toString(),
      items: items,
      total: total,
      date: new Date().toISOString(),
      status: 'Confirmado',
    };

    // Salvar no histórico
    const orders = JSON.parse(localStorage.getItem('velvet_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('velvet_orders', JSON.stringify(orders));

    clearCart();
    toast.success('Pedido realizado com sucesso!');
    navigate('/profile/orders');
  };

  return (
    <div className="bg-[#fff6e9] min-h-screen pb-[100px]">
      {/* Header */}
      <div className="bg-[#4f2c1d] content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[13px] pt-[70px] px-[22px] rounded-bl-[16px] rounded-br-[16px] shadow-[0px_0px_12px_0px_rgba(79,44,29,0.16)]">
        <h1 className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] text-[#fff6e9] text-[24px]">
          Carrinho
        </h1>
      </div>

      <div className="px-[22px] py-[20px]">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="font-['Newsreader:Regular',sans-serif] text-[#4f2c1d] text-[18px] mb-4">
              Seu carrinho está vazio
            </p>
            <Button onClick={() => navigate('/home')}>Continuar comprando</Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 mb-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-[12px] p-4 shadow-md border border-[#4f2c1d]"
                >
                  <div className="flex gap-3">
                    <div
                      className="w-20 h-20 bg-[#fff6e9] rounded-[8px] flex-shrink-0 cursor-pointer"
                      onClick={() => navigate(`/products/${item.id}`)}
                    >
                      {/* Placeholder para imagem */}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-['Newsreader:Regular',sans-serif] text-[#4f2c1d] text-[16px] mb-1">
                        {item.name}
                      </h3>
                      <p className="font-['Poppins:Regular',sans-serif] text-[#a65110] text-[12px] mb-2">
                        {item.weight}kg - R$ {(item.price * item.weight).toFixed(2)}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 border border-[#4f2c1d] rounded-[8px] px-2 py-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="text-[#4f2c1d] hover:text-[#e6642f]"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px] w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="text-[#4f2c1d] hover:text-[#e6642f]"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => {
                            removeFromCart(item.id);
                            toast.success('Item removido do carrinho');
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-['Newsreader:Bold',sans-serif] font-bold text-[#4f2c1d] text-[18px]">
                        R$ {(item.price * item.weight * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-[12px] p-4 shadow-md border border-[#4f2c1d] mb-6">
              <div className="flex justify-between items-center mb-2">
                <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
                  Subtotal
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
                  R$ {total.toFixed(2)}
                </p>
              </div>
              <div className="flex justify-between items-center mb-2">
                <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
                  Entrega
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
                  R$ 10,00
                </p>
              </div>
              <div className="bg-[#a65110] h-px my-3" />
              <div className="flex justify-between items-center">
                <p className="font-['Newsreader:Bold',sans-serif] font-bold text-[#4f2c1d] text-[18px]">
                  Total
                </p>
                <p className="font-['Newsreader:Bold',sans-serif] font-bold text-[#4f2c1d] text-[18px]">
                  R$ {(total + 10).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button onClick={handleCheckout} fullWidth>
                Finalizar pedido
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/home')}
                fullWidth
              >
                Continuar comprando
              </Button>
            </div>
          </>
        )}
      </div>

      <Navbar />
    </div>
  );
}
