import React, { useState, useEffect } from 'react';
import ValueProposition from './components/ValueProposition';
import ProductTeaser from './components/ProductTeaser';
import OperationalEcosystem from './components/OperationalEcosystem';
import CriticalAttention from './components/CriticalAttention';
import Footer from './components/Footer';

function App() {
  const [auditedCompanies, setAuditedCompanies] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAuditedCompanies(prevCount => prevCount + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900 text-white-stark min-h-screen font-sans">
      <div className="min-h-screen flex flex-col justify-center items-center">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold tracking-tighter">
            A Orquestração de Recursos que a sua Empresa não consegue fazer sozinha.
          </h1>
          <p className="mt-4 text-lg font-medium tracking-wide">
            Uma rede privada de cooperação empresarial baseada em dados reais, escala industrial e governação soberana.
          </p>
          <div className="mt-8">
            <button className="bg-cyan-600 text-white-stark font-bold py-3 px-6 rounded-md">
              Iniciar Candidatura de Empresa
            </button>
          </div>
          <div className="mt-12 text-sm">
            <p>Empresas em Auditoria: <span className="font-bold">{auditedCompanies}</span></p>
          </div>
        </div>
      </div>
      <ValueProposition />
      <ProductTeaser />
      <OperationalEcosystem />
      <CriticalAttention />
      <Footer />
    </div>
  );
}

export default App;
