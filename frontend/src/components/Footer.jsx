import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white-stark py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="flex space-x-6">
            <a href="#" className="hover:text-cyan-600">Protocolos de Rede</a>
            <a href="#" className="hover:text-cyan-600">Portal de Transparência</a>
            <a href="#" className="hover:text-cyan-600">Certificações de Dados</a>
          </div>
          <div>
            <p className="text-sm">
              <span className="font-bold text-cyan-600">Sistema Ativo:</span> Protocolo v1.0 em vigor
            </p>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Horizon360. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
