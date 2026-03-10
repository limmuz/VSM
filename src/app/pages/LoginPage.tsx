import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import svgPaths from '../../imports/svg-d0p9dvdg51';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Preencha todos os campos');
      return;
    }

    const success = await login(email, password);
    if (success) {
      navigate('/home');
    } else {
      setError('Email ou senha incorretos');
    }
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
              <p className="leading-[normal]">Sejam bem vindos a Velvet Slice!</p>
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
                        id="Vector"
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
                <p className="leading-[normal]">Senha</p>
              </div>
              <div className="min-h-[50px] relative rounded-[8px] shrink-0 w-full">
                <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full h-full px-[12px] bg-transparent font-['Poppins:Regular',sans-serif] text-[14px] text-[#4f2c1d] placeholder:text-[#a65110] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="mr-3 cursor-pointer h-[15px] shrink-0 w-[22px]"
                  >
                    {showPassword ? (
                      <EyeOff className="w-full h-full text-[#a65110]" />
                    ) : (
                      <Eye className="w-full h-full text-[#a65110]" />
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

            <p className="font-['Josefin_Sans:Regular',sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#a65110] text-[0px] text-[14px] text-right w-[min-content]">
              <span className="leading-[normal]">Esqueceu senha? Clique </span>
              <span
                className="decoration-solid leading-[normal] text-[#4f2c1d] underline cursor-pointer"
                onClick={() => navigate('/reset-password')}
              >
                aqui
              </span>
              <span className="leading-[normal]">!</span>
            </p>

            <Button type="submit" fullWidth>
              Entrar
            </Button>

            <div className="bg-[#a65110] h-px shrink-0 w-full" />

            <p className="font-['Josefin_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#809076] text-[0px] text-[14px] whitespace-nowrap">
              <span className="leading-[normal] text-[#a65110]">
                Ainda não possui conta? Crie uma{' '}
              </span>
              <span
                className="decoration-solid leading-[normal] text-[#4f2c1d] underline cursor-pointer"
                onClick={() => navigate('/register')}
              >
                aqui
              </span>
              <span className="leading-[normal] text-[#a65110]">!</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
