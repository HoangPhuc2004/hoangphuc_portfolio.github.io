import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  visible: boolean;
  onClick: () => void;
}

export default function BackToTopButton({ visible, onClick }: BackToTopButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Lên đầu trang"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark hover:-translate-y-1 transition-all duration-300 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
