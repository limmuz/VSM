import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuth } from '../contexts/AuthContext';
import {
  User,
  Settings,
  CreditCard,
  ShoppingBag,
  LogOut,
  Trash2,
  ChevronRight,
  Edit,
  Plus,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit';
  cardNumber: string;
  holderName: string;
  expiry: string;
}

interface Order {
  id: string;
  items: any[];
  total: number;
  date: string;
  status: string;
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout, updateUser, deleteAccount } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  // Estado para edição de perfil
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editAddress, setEditAddress] = useState(user?.address || '');

  // Estado para métodos de pagamento
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(() => {
    const saved = localStorage.getItem('velvet_payment_methods');
    return saved ? JSON.parse(saved) : [];
  });
  const [editingPayment, setEditingPayment] = useState<PaymentMethod | null>(null);
  const [newPayment, setNewPayment] = useState({
    type: 'credit' as 'credit' | 'debit',
    cardNumber: '',
    holderName: '',
    expiry: '',
  });

  // Histórico de pedidos
  const [orders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('velvet_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const handleSaveProfile = () => {
    updateUser({
      name: editName,
      email: editEmail,
      phone: editPhone,
      address: editAddress,
    });
    setShowEditModal(false);
    toast.success('Perfil atualizado com sucesso!');
  };

  const handleSavePayment = () => {
    if (!newPayment.cardNumber || !newPayment.holderName || !newPayment.expiry) {
      toast.error('Preencha todos os campos');
      return;
    }

    if (editingPayment) {
      const updated = paymentMethods.map((pm) =>
        pm.id === editingPayment.id ? { ...editingPayment, ...newPayment } : pm
      );
      setPaymentMethods(updated);
      localStorage.setItem('velvet_payment_methods', JSON.stringify(updated));
      toast.success('Cartão atualizado com sucesso!');
    } else {
      const newMethod: PaymentMethod = {
        id: Date.now().toString(),
        ...newPayment,
      };
      const updated = [...paymentMethods, newMethod];
      setPaymentMethods(updated);
      localStorage.setItem('velvet_payment_methods', JSON.stringify(updated));
      toast.success('Cartão adicionado com sucesso!');
    }

    setShowPaymentModal(false);
    setEditingPayment(null);
    setNewPayment({ type: 'credit', cardNumber: '', holderName: '', expiry: '' });
  };

  const handleDeletePayment = (id: string) => {
    const updated = paymentMethods.filter((pm) => pm.id !== id);
    setPaymentMethods(updated);
    localStorage.setItem('velvet_payment_methods', JSON.stringify(updated));
    toast.success('Cartão removido');
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmText === 'DELETAR CONTA') {
      deleteAccount();
      toast.success('Conta deletada com sucesso');
      navigate('/login');
    } else {
      toast.error('Digite exatamente "DELETAR CONTA" para confirmar');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logout realizado com sucesso');
    navigate('/login');
  };

  return (
    <div className="bg-[#fff6e9] min-h-screen pb-[100px]">
      {/* Header */}
      <div className="bg-[#4f2c1d] content-stretch flex flex-col gap-[16px] items-center overflow-clip pb-[13px] pt-[70px] px-[22px] rounded-bl-[16px] rounded-br-[16px] shadow-[0px_0px_12px_0px_rgba(79,44,29,0.16)]">
        <div className="w-20 h-20 bg-[#fff6e9] rounded-full flex items-center justify-center">
          <User className="w-10 h-10 text-[#4f2c1d]" />
        </div>
        <h1 className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] text-[#fff6e9] text-[24px]">
          {user?.name || 'Usuário'}
        </h1>
        <p className="font-['Poppins:Regular',sans-serif] text-[#a65110] text-[14px]">
          {user?.email}
        </p>
      </div>

      <div className="px-[22px] py-[20px] flex flex-col gap-4">
        {/* Informações Pessoais */}
        <button
          onClick={() => {
            setEditName(user?.name || '');
            setEditEmail(user?.email || '');
            setEditPhone(user?.phone || '');
            setEditAddress(user?.address || '');
            setShowEditModal(true);
          }}
          className="bg-white rounded-[12px] p-4 shadow-md border border-[#4f2c1d] flex items-center justify-between hover:bg-[#fff6e9] transition-colors"
        >
          <div className="flex items-center gap-3">
            <Settings className="w-6 h-6 text-[#4f2c1d]" />
            <div className="text-left">
              <p className="font-['Newsreader:Regular',sans-serif] text-[#4f2c1d] text-[16px]">
                Informações Pessoais
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[#a65110] text-[12px]">
                Editar nome, email, telefone
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#4f2c1d]" />
        </button>

        {/* Histórico de Pedidos */}
        <button
          onClick={() => setShowOrdersModal(true)}
          className="bg-white rounded-[12px] p-4 shadow-md border border-[#4f2c1d] flex items-center justify-between hover:bg-[#fff6e9] transition-colors"
        >
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-[#4f2c1d]" />
            <div className="text-left">
              <p className="font-['Newsreader:Regular',sans-serif] text-[#4f2c1d] text-[16px]">
                Histórico de Pedidos
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[#a65110] text-[12px]">
                {orders.length} pedidos realizados
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#4f2c1d]" />
        </button>

        {/* Formas de Pagamento */}
        <div className="bg-white rounded-[12px] p-4 shadow-md border border-[#4f2c1d]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <CreditCard className="w-6 h-6 text-[#4f2c1d]" />
              <p className="font-['Newsreader:Regular',sans-serif] text-[#4f2c1d] text-[16px]">
                Formas de Pagamento
              </p>
            </div>
            <button
              onClick={() => {
                setEditingPayment(null);
                setNewPayment({ type: 'credit', cardNumber: '', holderName: '', expiry: '' });
                setShowPaymentModal(true);
              }}
              className="bg-[#e6642f] rounded-full p-2 hover:opacity-90"
            >
              <Plus className="w-4 h-4 text-[#fff6e9]" />
            </button>
          </div>

          {paymentMethods.length === 0 ? (
            <p className="font-['Poppins:Regular',sans-serif] text-[#a65110] text-[12px] text-center py-2">
              Nenhum cartão cadastrado
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex items-center justify-between p-2 border border-[#a65110] rounded-[8px]"
                >
                  <div>
                    <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
                      •••• {method.cardNumber.slice(-4)}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[#a65110] text-[12px]">
                      {method.holderName}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingPayment(method);
                        setNewPayment({
                          type: method.type,
                          cardNumber: method.cardNumber,
                          holderName: method.holderName,
                          expiry: method.expiry,
                        });
                        setShowPaymentModal(true);
                      }}
                      className="text-[#4f2c1d] hover:text-[#e6642f]"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeletePayment(method.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="bg-white rounded-[12px] p-4 shadow-md border border-[#4f2c1d] flex items-center justify-between hover:bg-red-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <LogOut className="w-6 h-6 text-[#4f2c1d]" />
            <p className="font-['Newsreader:Regular',sans-serif] text-[#4f2c1d] text-[16px]">
              Sair da Conta
            </p>
          </div>
        </button>

        {/* Deletar Conta */}
        <button
          onClick={() => setShowDeleteAccountModal(true)}
          className="bg-white rounded-[12px] p-4 shadow-md border-2 border-red-500 flex items-center justify-between hover:bg-red-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Trash2 className="w-6 h-6 text-red-500" />
            <p className="font-['Newsreader:Regular',sans-serif] text-red-500 text-[16px]">
              Deletar Conta
            </p>
          </div>
        </button>
      </div>

      {/* Modal de Edição de Perfil */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Editar Perfil"
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Nome"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Seu nome"
          />
          <Input
            label="Email"
            type="email"
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
            placeholder="seu@email.com"
          />
          <Input
            label="Telefone"
            value={editPhone}
            onChange={(e) => setEditPhone(e.target.value)}
            placeholder="(00) 00000-0000"
          />
          <Input
            label="Endereço"
            value={editAddress}
            onChange={(e) => setEditAddress(e.target.value)}
            placeholder="Rua, número, bairro, cidade"
          />
          <Button onClick={handleSaveProfile} fullWidth>
            Salvar
          </Button>
        </div>
      </Modal>

      {/* Modal de Pagamento */}
      <Modal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        title={editingPayment ? 'Editar Cartão' : 'Adicionar Cartão'}
      >
        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setNewPayment({ ...newPayment, type: 'credit' })}
              className={`flex-1 py-2 rounded-[8px] border-2 ${
                newPayment.type === 'credit'
                  ? 'border-[#e6642f] bg-[#e6642f] text-white'
                  : 'border-[#4f2c1d] text-[#4f2c1d]'
              }`}
            >
              Crédito
            </button>
            <button
              onClick={() => setNewPayment({ ...newPayment, type: 'debit' })}
              className={`flex-1 py-2 rounded-[8px] border-2 ${
                newPayment.type === 'debit'
                  ? 'border-[#e6642f] bg-[#e6642f] text-white'
                  : 'border-[#4f2c1d] text-[#4f2c1d]'
              }`}
            >
              Débito
            </button>
          </div>
          <Input
            label="Número do Cartão"
            value={newPayment.cardNumber}
            onChange={(e) =>
              setNewPayment({ ...newPayment, cardNumber: e.target.value })
            }
            placeholder="0000 0000 0000 0000"
            maxLength={16}
          />
          <Input
            label="Nome no Cartão"
            value={newPayment.holderName}
            onChange={(e) =>
              setNewPayment({ ...newPayment, holderName: e.target.value })
            }
            placeholder="Nome como está no cartão"
          />
          <Input
            label="Validade"
            value={newPayment.expiry}
            onChange={(e) =>
              setNewPayment({ ...newPayment, expiry: e.target.value })
            }
            placeholder="MM/AA"
            maxLength={5}
          />
          <Button onClick={handleSavePayment} fullWidth>
            Salvar
          </Button>
        </div>
      </Modal>

      {/* Modal de Histórico de Pedidos */}
      <Modal
        isOpen={showOrdersModal}
        onClose={() => setShowOrdersModal(false)}
        title="Histórico de Pedidos"
      >
        {orders.length === 0 ? (
          <p className="text-center text-[#a65110] py-4">
            Você ainda não fez nenhum pedido
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-[#4f2c1d] rounded-[8px] p-3"
              >
                <div className="flex justify-between mb-2">
                  <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
                    Pedido #{order.id.slice(-6)}
                  </p>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[12px]">
                    {order.status}
                  </span>
                </div>
                <p className="font-['Poppins:Regular',sans-serif] text-[#a65110] text-[12px] mb-1">
                  {new Date(order.date).toLocaleDateString('pt-BR')}
                </p>
                <p className="font-['Newsreader:Bold',sans-serif] font-bold text-[#4f2c1d] text-[16px]">
                  R$ {order.total.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Modal de Deletar Conta */}
      <Modal
        isOpen={showDeleteAccountModal}
        onClose={() => {
          setShowDeleteAccountModal(false);
          setDeleteConfirmText('');
        }}
        title="Deletar Conta"
      >
        <div className="flex flex-col gap-4">
          <div className="bg-red-50 border border-red-300 rounded-[8px] p-4">
            <p className="font-['Poppins:Regular',sans-serif] text-red-700 text-[14px] text-center">
              ⚠️ ATENÇÃO: Esta ação é irreversível!
            </p>
          </div>
          <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
            Ao deletar sua conta, todos os seus dados, histórico de pedidos e
            informações de pagamento serão permanentemente removidos.
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[#4f2c1d] text-[14px]">
            Para confirmar, digite exatamente:{' '}
            <span className="font-bold">DELETAR CONTA</span>
          </p>
          <Input
            value={deleteConfirmText}
            onChange={(e) => setDeleteConfirmText(e.target.value)}
            placeholder="Digite DELETAR CONTA"
          />
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setShowDeleteAccountModal(false);
                setDeleteConfirmText('');
              }}
              fullWidth
            >
              Cancelar
            </Button>
            <button
              onClick={handleDeleteAccount}
              disabled={deleteConfirmText !== 'DELETAR CONTA'}
              className="flex-1 bg-red-500 text-white py-2 rounded-[100px] font-['Newsreader:Bold',sans-serif] font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-600 transition-colors"
            >
              Deletar
            </button>
          </div>
        </div>
      </Modal>

      <Navbar />
    </div>
  );
}
