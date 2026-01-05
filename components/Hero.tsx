
import React from 'react';

const Hero: React.FC = () => {
  const scrollToOrcamento = () => {
    document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-sm font-medium tracking-wide animate-pulse">
          🚀 Inovação & Tecnologia Sob Medida
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 max-w-4xl mx-auto">
          Transforme sua ideia em um Sistema de <span className="text-blue-500">Alta Performance</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Desenvolvimento sob medida para empresas que querem crescer. 
          Sem modelos prontos, feito exclusivamente para as necessidades do seu negócio.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={scrollToOrcamento}
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] active:scale-95"
          >
            Iniciar Projeto Agora
          </button>
          <button 
            onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-8 py-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-white rounded-xl font-bold text-lg transition-all"
          >
            Ver Serviços
          </button>
        </div>

        <div className="mt-20 flex items-center justify-center space-x-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="text-sm font-semibold tracking-widest text-slate-400 uppercase">Trusted by innovators</span>
          {/* Mock partners/tech stack */}
          <div className="flex space-x-6 text-2xl font-bold text-slate-500">
             <span>React</span>
             <span>Node.js</span>
             <span>AWS</span>
             <span>Next.js</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
