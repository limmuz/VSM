import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}

export function Modal({ isOpen, onClose, children, title }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <div className="relative bg-[#fff6e9] rounded-[12px] shadow-[0px_0px_16px_0px_rgba(79,44,29,0.24)] w-[calc(100%-48px)] max-w-[400px] max-h-[80vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#fff6e9] border-b border-[#a65110] px-[16px] py-[12px] flex items-center justify-between">
          {title && (
            <h2 className="font-['Newsreader:Regular',sans-serif] text-[20px] text-[#4f2c1d]">
              {title}
            </h2>
          )}
          <button
            onClick={onClose}
            className="ml-auto p-2 hover:bg-[#fff6e9]/80 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-[#4f2c1d]" />
          </button>
        </div>
        <div className="px-[16px] py-[16px]">{children}</div>
      </div>
    </div>
  );
}
