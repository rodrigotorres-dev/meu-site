import { RiArrowDownLine, RiShiningFill } from "react-icons/ri";

function Hero() {
  return (
    <>
      <div className="flex justify-between items-center bg-(--ink) p-12 gap-4">
        {/* Content Hero */}
        <div className="flex flex-col gap-4">
          <span className="text-(--accent)">
            ★ Presença digital que converte
          </span>
          <h1 className="text-(--paper) font-(--ff-title) text-8xl w-lg">
            Sites que <span className="text-(--accent)">vendem</span>
            <br /> de verdade.
          </h1>
          <p className="w-96 text-(--warm)">
            Criamos sites institucionais, cardápios, linktrees, portfólios e
            páginas de captura — cada pixel com propósito, cada segundo
            contando.
          </p>
          <div className="flex gap-4">
            <button className="border-2 border-(--accent) bg-(--paper) p-2 ">
              VER SERVIÇOS
            </button>
            <button className="flex gap-1 items-center text-(--warm) ">Como funciona <RiArrowDownLine /></button>
          </div>
        </div>
        {/* Image Hero */}
        <div>
          <img src="./public/banner.svg" alt="" className="w-lg"/>
        </div>
      </div>
      {/* div Scroll */}
      <div className="overflow-hidden bg-(--muted) p-2 mb-2 border-y  border-(--warm)">
  <div className="flex animate-marquee whitespace-nowrap w-max ">
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Sites Institucionais</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Linktree Personalizado</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Cardápio Online</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Portfólio com IA</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Página de Captura</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Design Moderno</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Entrega Rápida</span>
    {/* Duplicado para loop contínuo */}
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Sites Institucionais</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Linktree Personalizado</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Cardápio Online</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Portfólio com IA</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Página de Captura</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Design Moderno</span>
    <span className="flex items-center mx-8 gap-2 text-(--warm)"><RiShiningFill className="text-(--accent)"/>Entrega Rápida</span>
  </div>
</div>
    </>
  );
}

export default Hero;
