import React from 'react';

const ProductTeaser = () => {
  return (
    <div className="py-20 bg-slate-900 text-white-stark">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold tracking-tighter">A Dashboard Institucional</h2>
        <div className="mt-12">
          {/* Placeholder for the high-fidelity mockup */}
          <img src="https://via.placeholder.com/800x450.png/0f172a/ffffff?text=Dashboard+Mockup" alt="Dashboard Institucional Mockup" className="mx-auto rounded-lg shadow-2xl"/>
          <p className="mt-4 text-medium text-cyan-600">Nenhum dado é trocado sem assinatura digital de conformidade.</p>
        </div>
      </div>
    </div>
  );
};

export default ProductTeaser;
