import React from 'react';

const ValueProposition = () => {
  return (
    <div className="py-20 bg-slate-900 text-white-stark">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold tracking-tighter">O Poder da Rede</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="p-8 border border-cyan-600 rounded-lg">
            <h3 className="text-2xl font-extrabold">Escala Agregada</h3>
            <p className="mt-4 text-medium">PMEs a comprar como multinacionais através do módulo de Compras Coletivas.</p>
          </div>
          <div className="p-8 border border-cyan-600 rounded-lg">
            <h3 className="text-2xl font-extrabold">Visibilidade 360</h3>
            <p className="mt-4 text-medium">O fim da "cegueira operacional" com dados consolidados.</p>
          </div>
          <div className="p-8 border border-cyan-600 rounded-lg">
            <h3 className="text-2xl font-extrabold">Segurança de Estado</h3>
            <p className="mt-4 text-medium">A garantia de que a cooperação ocorre sob conformidade legal rigorosa (RGPD e Auditoria).</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValueProposition;
