
import React from 'react';
import { Icons } from '../constants';

const services = [
  {
    title: 'Sites Institucionais',
    description: 'Websites modernos, responsivos e otimizados para SEO que transmitem autoridade para sua marca.',
    icon: <Icons.Website />,
    color: 'from-blue-500/20 to-blue-600/5'
  },
  {
    title: 'Sistemas de Gestão',
    description: 'Dashboards administrativos e ERPs customizados para automatizar o coração da sua empresa.',
    icon: <Icons.Dashboard />,
    color: 'from-indigo-500/20 to-indigo-600/5'
  },
  {
    title: 'Landing Pages',
    description: 'Páginas focadas 100% em conversão, transformando visitantes em clientes de forma eficiente.',
    icon: <Icons.LandingPage />,
    color: 'from-cyan-500/20 to-cyan-600/5'
  },
  {
    title: 'Automação e APIs',
    description: 'Integração entre ferramentas e criação de robôs para poupar tempo e escalar processos.',
    icon: <Icons.Automation />,
    color: 'from-violet-500/20 to-violet-600/5'
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Soluções que impulsionam</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Desenvolvimento técnico de alto nível aplicado aos seus objetivos comerciais.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
