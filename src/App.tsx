/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-[360px] rounded-[12px] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
        
        {/* Top Text */}
        <h1 className="text-center font-semibold text-black text-[17px] mb-4">
          Siga o tutorial abaixo 👇
        </h1>

        {/* GIF Area */}
        <div className="w-full bg-gray-100 rounded-[8px] overflow-hidden mb-5">
          <img 
            src="https://s12.gifyu.com/images/b37x6.gif" 
            alt="Tutorial passo a passo" 
            className="w-full h-auto block"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Instructions */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex items-start gap-2">
            <span className="text-[#ff0000] font-bold">1)</span>
            <p className="text-[#333333] text-[15px] leading-relaxed">
              Toque nos três pontinhos (canto superior da tela)
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-[#ff0000] font-bold">2)</span>
            <p className="text-[#333333] text-[15px] leading-relaxed">
              Escolha "Abrir no navegador"
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-[#ff0000] font-bold">3)</span>
            <p className="text-[#333333] text-[15px] leading-relaxed">
              Agora toque no botão vermelho para abrir o Telegram
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <a 
          href="https://t.me/luizaeduardapriv1bot" 
          className="flex items-center justify-center w-full bg-[#e50914] text-white font-bold rounded-[8px] py-[15px] text-[15px] transition-all duration-200 hover:bg-[#cc0812] active:scale-[0.98] mb-4"
        >
          ABRIR TELEGRAM
        </a>

        {/* Security Text */}
        <p className="text-center text-[#999999] text-[11px]">
          Redirecionamento seguro • Nunca armazenamos dados pessoais.
        </p>

      </div>
    </div>
  );
}

