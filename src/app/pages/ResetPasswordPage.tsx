import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import svgPaths from '../../imports/svg-4esaztc8ta';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !newPassword || !confirmPassword) {
      setError('Preencha todos os campos');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (newPassword.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    // Simular redefinição de senha
    toast.success('Senha redefinida com sucesso!');
    navigate('/login');
  };

  return (
    <div className="bg-[#fff6e9] content-stretch flex flex-col items-center justify-center px-[24px] py-[40px] min-h-screen">
      <div className="bg-[#fff6e9] relative rounded-[12px] shadow-[0px_0px_16px_0px_rgba(79,44,29,0.24)] shrink-0 w-full max-w-[400px]">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <form
            onSubmit={handleSubmit}
            className="content-stretch flex flex-col gap-[16px] items-center justify-center px-[16px] py-[24px] relative w-full"
          >
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0">
              <p className="font-['Newsreader:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4f2c1d] text-[24px]">
                Velvet Slice
              </p>
            </div>
            <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4f2c1d] text-[14px] whitespace-nowrap">
              <p className="leading-[normal]">Esqueceu senha?</p>
            </div>
            <div className="bg-[#a65110] h-px shrink-0 w-full" />

            <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4f2c1d] text-[14px] w-full">
                <p className="leading-[normal]">Email</p>
              </div>
              <div className="min-h-[50px] relative rounded-[8px] shrink-0 w-full">
                <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Digite seu email"
                    className="w-full h-full px-[12px] bg-transparent font-['Poppins:Regular',sans-serif] text-[14px] text-[#4f2c1d] placeholder:text-[#a65110] outline-none"
                  />
                  <div className="h-[16px] mr-3 shrink-0 w-[20px]">
                    <svg
                      className="block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 20 16"
                    >
                      <path
                        d={svgPaths.p24487700}
                        fill="var(--fill-0, #A65110)"
                      />
                    </svg>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute border-2 border-[#4f2c1d] border-solid inset-0 pointer-events-none rounded-[8px]"
                />
              </div>
            </div>

            <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4f2c1d] text-[14px] w-full">
                <p className="leading-[normal]">Nova Senha</p>
              </div>
              <div className="min-h-[50px] relative rounded-[8px] shrink-0 w-full">
                <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full h-full px-[12px] bg-transparent font-['Poppins:Regular',sans-serif] text-[14px] text-[#4f2c1d] placeholder:text-[#a65110] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="mr-3 cursor-pointer"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-[22px] h-[15px] text-[#a65110]" />
                    ) : (
                      <Eye className="w-[22px] h-[15px] text-[#a65110]" />
                    )}
                  </button>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute border-2 border-[#4f2c1d] border-solid inset-0 pointer-events-none rounded-[8px]"
                />
              </div>
            </div>

            <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4f2c1d] text-[14px] w-full">
                <p className="leading-[normal]">Confirmar Senha</p>
              </div>
              <div className="min-h-[50px] relative rounded-[8px] shrink-0 w-full">
                <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full h-full px-[12px] bg-transparent font-['Poppins:Regular',sans-serif] text-[14px] text-[#4f2c1d] placeholder:text-[#a65110] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="mr-3 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-[22px] h-[15px] text-[#a65110]" />
                    ) : (
                      <Eye className="w-[22px] h-[15px] text-[#a65110]" />
                    )}
                  </button>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute border-2 border-[#4f2c1d] border-solid inset-0 pointer-events-none rounded-[8px]"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-[14px] font-['Poppins:Regular',sans-serif]">
                {error}
              </p>
            )}

            <Button type="submit" fullWidth>
              Redefinir
            </Button>

            <div className="bg-[#a65110] h-px shrink-0 w-full" />

            <p className="font-['Josefin_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#809076] text-[0px] text-[14px] whitespace-nowrap">
              <span className="leading-[normal] text-[#a65110]">
                Lembrou a senha?{' '}
              </span>
              <span
                className="decoration-solid leading-[normal] text-[#4f2c1d] underline cursor-pointer"
                onClick={() => navigate('/login')}
              >
                Faça login
              </span>
              <span className="leading-[normal] text-[#a65110]">!</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
