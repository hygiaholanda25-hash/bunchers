import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScanFace, CheckCircle } from 'lucide-react';

export function SecurityGate({ onComplete }: { onComplete: () => void }) {
  const [status, setStatus] = useState<'scanning' | 'verified'>('scanning');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStatus('verified');
    }, 2500);

    const timer2 = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 text-white"
        >
          <div className="relative flex flex-col items-center">
            {status === 'scanning' ? (
              <>
                <div className="relative w-32 h-32 mb-6">
                  <ScanFace className="w-full h-full text-blue-400 opacity-50" />
                  <motion.div
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 right-0 h-1 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] z-10"
                  />
                </div>
                <h2 className="text-2xl font-bold mb-2">Verificação de Identidade</h2>
                <p className="text-slate-400 text-center max-w-xs">
                  Analisando biometria facial para garantir maioridade e segurança da plataforma...
                </p>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center"
              >
                <CheckCircle className="w-32 h-32 text-green-500 mb-6" />
                <h2 className="text-2xl font-bold mb-2">Identidade Verificada</h2>
                <p className="text-slate-400">Acesso liberado ao Bunchers.</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
