
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { ProjectType, BudgetRange, QuoteFormData } from '../types';
import { Icons } from '../constants';

const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    whatsapp: '',
    projectType: '',
    budget: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [improving, setImproving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Simple WhatsApp Mask: (00) 00000-0000
  const formatWhatsApp = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
    }
    return value.substring(0, 15);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'whatsapp') {
      setFormData(prev => ({ ...prev, whatsapp: formatWhatsApp(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      alert("Sucesso! Sua solicitação foi enviada. Entrarei em contato em breve via WhatsApp para agendarmos uma conversa técnica.");
      setFormData({
        fullName: '',
        whatsapp: '',
        projectType: '',
        budget: '',
        description: ''
      });
    }, 1500);
  };

  const handleImproveDescription = async () => {
    if (!formData.description || formData.description.length < 10) {
      alert("Por favor, descreva um pouco seu projeto primeiro para que eu possa ajudar.");
      return;
    }

    setImproving(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Aja como um arquiteto de software. Melhore e torne mais técnico este resumo de projeto para um formulário de orçamento, mantendo-o conciso mas profissional em português do Brasil: "${formData.description}"`,
      });
      
      const improvedText = response.text;
      if (improvedText) {
        setFormData(prev => ({ ...prev, description: improvedText.trim() }));
      }
    } catch (error) {
      console.error("Gemini Error:", error);
    } finally {
      setImproving(false);
    }
  };

  if (submitted) {
    return (
      <section id="orcamento" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-xl mx-auto p-12 glass rounded-3xl border border-green-500/30">
             <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icons.Check />
             </div>
             <h2 className="text-3xl font-bold text-white mb-4">Solicitação Enviada!</h2>
             <p className="text-slate-300">Obrigado pelo interesse. Analisarei seu pedido pessoalmente e retornarei em até 24 horas.</p>
             <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-blue-400 hover:text-blue-300 font-semibold underline"
             >
                Enviar novo pedido
             </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="orcamento" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Iniciar meu projeto</h2>
            <p className="text-slate-400">Preencha os detalhes abaixo para receber uma análise técnica gratuita.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-slate-900 p-8 md:p-12 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full"></div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">Nome Completo</label>
                <input 
                  required
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Ex: João Silva"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">WhatsApp</label>
                <input 
                  required
                  type="text"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="(00) 00000-0000"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">Tipo de Projeto</label>
                <select 
                  required
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Selecione...</option>
                  {Object.values(ProjectType).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">Orçamento Estimado</label>
                <select 
                  required
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Selecione...</option>
                  {Object.values(BudgetRange).map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2 mb-8">
              <div className="flex justify-between items-end mb-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">Descrição do Projeto</label>
                <button 
                  type="button"
                  onClick={handleImproveDescription}
                  disabled={improving}
                  className="text-xs flex items-center space-x-1 text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 px-2 py-1 rounded-md border border-blue-500/20"
                >
                  <Icons.Magic />
                  <span>{improving ? 'Melhorando...' : 'Melhorar com IA'}</span>
                </button>
              </div>
              <textarea 
                required
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Conte-me os detalhes: Qual o objetivo? Quem é o público? Existe algum prazo?"
                rows={5}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-blue-900/40 hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center space-x-3 disabled:opacity-70"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <span>Solicitar Análise Gratuita</span>
              )}
            </button>
            <p className="text-center text-xs text-slate-500 mt-4">
              Ao enviar, você concorda com nossos termos de privacidade. Seus dados estão seguros.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default QuoteForm;
