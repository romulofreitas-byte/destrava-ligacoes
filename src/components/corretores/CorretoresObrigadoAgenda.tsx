const DIAS = [
  {
    quando: 'Quarta, 02/12',
    hora: '19h às 22h',
    titulo: 'Módulo 1',
    detalhe: 'Ao vivo. A estrutura da ligação e o argumento. Confirma em Eventos futuros, na plataforma.',
  },
  {
    quando: 'Quinta, 03/12',
    hora: '19h às 22h',
    titulo: 'Módulo 2',
    detalhe: 'Ao vivo, de simulações. Confirma no mesmo lugar do primeiro módulo.',
  },
];

export function CorretoresObrigadoAgenda() {
  return (
    <div className="mt-10 space-y-8">
      <section>
        <h2 className="text-white text-lg font-bold">Como entrar</h2>
        <ol className="mt-4 grid gap-3">
          <li className="rounded-2xl border border-gray-700/50 bg-gray-800/40 p-5">
            <p className="text-yellow-400 text-xs font-black tracking-[0.14em]">01 · E-MAIL</p>
            <p className="mt-2 text-white font-bold text-lg">O acesso chega no Circle</p>
            <p className="mt-2 text-gray-300 text-sm sm:text-base leading-relaxed">
              A compra está confirmada. Você entra na plataforma do Mundo Pódium. O e-mail de acesso
              sai da própria plataforma, no Circle. É esse e-mail que abre a sua conta.
            </p>
          </li>
          <li className="rounded-2xl border border-gray-700/50 bg-gray-800/40 p-5">
            <p className="text-yellow-400 text-xs font-black tracking-[0.14em]">02 · PLATAFORMA</p>
            <p className="mt-2 text-white font-bold text-lg">Confirma os dois encontros</p>
            <p className="mt-2 text-gray-300 text-sm sm:text-base leading-relaxed">
              Dentro da plataforma, olhe à direita. O menu se chama Eventos futuros. Lá estão a
              quarta, 02/12, e a quinta, 03/12, das 19h às 22h. Confirma a participação nos dois.
            </p>
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-white text-lg font-bold">As duas noites</h2>
        <ol className="mt-4 grid gap-3">
          {DIAS.map((dia) => (
            <li
              key={dia.quando}
              className="rounded-2xl border border-gray-700/50 bg-gray-800/40 p-5 transition-colors duration-300 hover:border-yellow-400/50"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-yellow-400 text-sm font-bold">{dia.quando}</p>
                <p className="text-white text-sm font-black">{dia.hora}</p>
              </div>
              <p className="mt-2 text-white font-bold text-lg">{dia.titulo}</p>
              <p className="mt-2 text-gray-300 text-sm sm:text-base leading-relaxed">{dia.detalhe}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
