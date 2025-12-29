import React from 'react';

const CriticalAttention = () => {
  return (
    <div className="py-20 bg-slate-900 text-white-stark">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold tracking-tighter">O Fator de Atenção Crítica</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="p-8 border border-cyan-600 rounded-lg">
            <h3 className="text-2xl font-extrabold">Barreira de Entrada Explícita</h3>
            <p className="mt-4 text-medium">Sujeito a Auditoria de NIF e Histórico Setorial.</p>
          </div>
          <div className="p-8 border border-cyan-600 rounded-lg">
            <h3 className="text-2xl font-extrabold">Foco em Governação</h3>
            <p className="mt-4 text-medium">Rastreabilidade de decisões e auditoria humana.</p>
          </div>
          <div className="p-8 border border-cyan-600 rounded-lg">
            <h3 className="text-2xl font-extrabold">Assinatura Digital de Protocolo</h3>
            <p className="mt-4 text-medium">A entrada na rede exige o aceite de um Protocolo v1.0.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriticalAttention;
