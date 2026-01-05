
import React from 'react';
import { Icons } from '../constants';

const differentiators = [
  {
    title: 'Código Limpo e Escalável',
    desc: 'Arquitetura moderna feita para crescer sem bugs ou lentidão no futuro.'
  },
  {
    title: 'Suporte Rápido e Humano',
    desc: 'Sem tickets infinitos. Contato direto com o desenvolvedor do seu projeto.'
  },
  {
    title: 'Foco em Resultados',
    desc: 'Não fazemos apenas "telas", criamos ferramentas que trazem ROI para você.'
  },
  {
    title: 'Tecnologia de Ponta',
    desc: 'Utilizamos o que há de mais atual: React, Node.js e Cloud Infrastructure.'
  }
];

const Features: React.FC = () => {
  return (
    <section id="diferenciais" className="py-24">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Por que confiar na <span className="text-blue-500 text-glow">DevSolutions</span>?
          </h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Muitas agências entregam modelos prontos. Nós entregamos engenharia. 
            Cada linha de código é escrita pensando na performance e na segurança da sua aplicação.
          </p>

          <div className="space-y-6">
            {differentiators.map((item, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                <div className="mt-1 p-1 bg-blue-500/20 rounded-full">
                  <Icons.Check />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{item.title}</h4>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full"></div>
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800" 
              alt="Code Interface" 
              className="w-full h-auto opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-xl border border-blue-500/30">
               <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-medium text-slate-200">99.9% Uptime garantido em todos os projetos</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
