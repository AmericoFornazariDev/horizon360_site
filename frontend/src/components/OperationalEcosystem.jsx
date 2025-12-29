import React from 'react';

const OperationalEcosystem = () => {
  const modules = [
    { name: 'Compras', description: 'Módulo de Compras: Otimização de aquisições através de escala agregada.' },
    { name: 'Marketplace', description: 'Módulo Marketplace: Plataforma de transações B2B exclusiva para membros.' },
    { name: 'Radar', description: 'Módulo Radar: Monitorização de mercado e identificação de oportunidades.' },
    { name: 'IA', description: 'Módulo IA: Decisão preditiva baseada em inteligência de rede.' },
    { name: 'Logística', description: 'Módulo Logística: Coordenação e otimização de cadeias de abastecimento.' },
    { name: 'Financeiro', description: 'Módulo Financeiro: Gestão de transações e compliance financeiro.' },
    { name: 'Auditoria', description: 'Módulo Auditoria: Rastreabilidade e verificação de operações.' },
    { name: 'Compliance', description: 'Módulo Compliance: Garantia de conformidade com RGPD e outras regulações.' },
    { name: 'Comunicação', description: 'Módulo Comunicação: Canal de comunicação seguro e encriptado.' },
    { name: 'Governação', description: 'Módulo Governação: Ferramentas para a gestão e votação de protocolos.' },
  ];

  return (
    <div className="py-20 bg-slate-900 text-white-stark">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold tracking-tighter">Ecossistema Operacional</h2>
        <div className="mt-12 grid md:grid-cols-5 gap-8">
          {modules.map(module => (
            <div key={module.name} className="p-4 border border-cyan-600 rounded-lg text-center">
              <h3 className="text-xl font-extrabold">{module.name}</h3>
              <p className="mt-2 text-sm text-medium">{module.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OperationalEcosystem;
