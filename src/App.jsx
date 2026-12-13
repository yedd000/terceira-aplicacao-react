import { useState } from 'react';

const PRODUTOS_DISPONIVEIS = [
  { id: 1, nome: 'Teclado Mecânico RGB', preco: 289.90 },
  { id: 2, nome: 'Mouse Gamer Sem Fio', preco: 179.50 },
  { id: 3, nome: 'Headset Surround 7.1', preco: 249.00 },
  { id: 4, nome: 'Mousepad Extra Grande', preco: 65.00 },
];

export default function App() {
  // ==========================================
  // PARTE 1: Contador simples com useState
  // ==========================================
  const [contador, setContador] = useState(0);

  // ==========================================
  // PARTE 2: Estado do Carrinho de Compras
  // ==========================================
  const [carrinho, setCarrinho] = useState([]);
  const [itemAdicionadoId, setItemAdicionadoId] = useState(null);

  // Adicionar item usando spread operator (...)
  function adicionarAoCarrinho(produto) {
    const novoItem = {
      ...produto,
      uid: crypto.randomUUID(), // ID único para permitir remover itens iguais individualmente
    };

    setCarrinho([...carrinho, novoItem]);

    // Feedback visual temporário no botão
    setItemAdicionadoId(produto.id);
    setTimeout(() => {
      setItemAdicionadoId((atual) => (atual === produto.id ? null : atual));
    }, 1000);
  }

  // Remover item sem mutar o array original
  function removerDoCarrinho(uidParaRemover) {
    const carrinhoAtualizado = [...carrinho].filter(
      (item) => item.uid !== uidParaRemover
    );
    setCarrinho(carrinhoAtualizado);
  }

  // Cálculo do valor total
  const valorTotal = carrinho.reduce((acumulador, item) => acumulador + item.preco, 0);

  // ==========================================
  // PARTE 3: Formulário de Checkout e Validação
  // ==========================================
  const [nomeCliente, setNomeCliente] = useState('');
  const [emailCliente, setEmailCliente] = useState('');
  const [erroNome, setErroNome] = useState('');
  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);

  function handleFinalizarPedido(e) {
    e.preventDefault();

    // Validação do campo nome
    if (!nomeCliente.trim()) {
      setErroNome('O nome completo é obrigatório para finalizar a compra.');
      return;
    }

    if (carrinho.length === 0) {
      alert('Adicione pelo menos um produto ao carrinho antes de finalizar.');
      return;
    }

    setErroNome('');
    setPedidoFinalizado(true);
    setCarrinho([]);
    setNomeCliente('');
    setEmailCliente('');
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* CABEÇALHO */}
        <header className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h1 className="text-2xl font-bold text-slate-900">
            Atividade Prática: Estado, Imutabilidade e Eventos no React
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Demonstração de ciclo de renderização, carrinho de compras com spread operator e validação de checkout.
          </p>
        </header>

        {/* PARTE 1: CONTADOR GUIADO */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold text-indigo-600 mb-2">
            Parte 1 – Exercício Guiado: Contador de Re-renderização
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Cada clique dispara a função atualizadora do <code className="bg-slate-100 px-1 rounded">useState</code>, provocando uma nova renderização do componente.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setContador(contador - 1)}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg font-bold transition"
            >
              -
            </button>
            <span className="text-2xl font-mono font-bold w-12 text-center">
              {contador}
            </span>
            <button
              onClick={() => setContador(contador + 1)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition"
            >
              +
            </button>
            <button
              onClick={() => setContador(0)}
              className="text-sm text-slate-500 hover:text-slate-800 underline ml-2"
            >
              Zerar
            </button>
          </div>
        </section>

        {/* PARTES 2 E 3: LOJA, CARRINHO E CHECKOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LISTA DE PRODUTOS (PARTE 2) */}
          <section className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold text-indigo-600 mb-4">
              Parte 2 – Catálogo de Produtos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRODUTOS_DISPONIVEIS.map((produto) => {
                const foiAdicionado = itemAdicionadoId === produto.id;

                return (
                  <div
                    key={produto.id}
                    className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-indigo-300 transition"
                  >
                    <div>
                      <h3 className="font-semibold text-slate-800">{produto.nome}</h3>
                      <p className="text-lg font-bold text-slate-900 mt-1">
                        R$ {produto.preco.toFixed(2).replace('.', ',')}
                      </p>
                    </div>

                    <button
                      onClick={() => adicionarAoCarrinho(produto)}
                      className={`mt-4 w-full py-2 px-4 rounded-lg font-medium text-white transition-colors duration-200 ${
                        foiAdicionado
                          ? 'bg-emerald-600'
                          : 'bg-indigo-600 hover:bg-indigo-700'
                      }`}
                    >
                      {foiAdicionado ? 'Adicionado! ✓' : 'Adicionar ao Carrinho'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* CARRINHO + CHECKOUT (PARTES 2 E 3) */}
          <aside className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-indigo-600 mb-4">
                Seu Carrinho ({carrinho.length})
              </h2>

              {carrinho.length === 0 ? (
                <p className="text-sm text-slate-400 italic">
                  Seu carrinho está vazio.
                </p>
              ) : (
                <ul className="divide-y divide-slate-200 max-h-60 overflow-y-auto pr-1">
                  {carrinho.map((item) => (
                    <li
                      key={item.uid}
                      className="py-2.5 flex items-center justify-between text-sm"
                    >
                      <div>
                        <p className="font-medium text-slate-800">{item.nome}</p>
                        <p className="text-slate-500">
                          R$ {item.preco.toFixed(2).replace('.', ',')}
                        </p>
                      </div>
                      <button
                        onClick={() => removerDoCarrinho(item.uid)}
                        className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1 rounded hover:bg-red-50 transition"
                      >
                        Remover
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="border-t border-slate-200 mt-4 pt-4 flex justify-between items-center">
                <span className="font-medium text-slate-600">Total:</span>
                <span className="text-xl font-bold text-slate-900">
                  R$ {valorTotal.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {/* FORMULÁRIO DE CHECKOUT (PARTE 3) */}
            <form onSubmit={handleFinalizarPedido} className="border-t border-slate-200 pt-4 space-y-4">
              <h3 className="font-semibold text-slate-800">
                Parte 3 – Checkout
              </h3>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  value={nomeCliente}
                  onChange={(e) => {
                    setNomeCliente(e.target.value);
                    if (erroNome) setErroNome('');
                    if (pedidoFinalizado) setPedidoFinalizado(false);
                  }}
                  placeholder="Digite seu nome"
                  className={`w-full px-3 py-2 border rounded-lg text-sm outline-none transition ${
                    erroNome
                      ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200'
                      : 'border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
                  }`}
                />
                {erroNome && (
                  <p className="text-red-500 text-xs mt-1 font-medium">
                    {erroNome}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  E-mail (opcional)
                </label>
                <input
                  type="email"
                  value={emailCliente}
                  onChange={(e) => setEmailCliente(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-sm transition"
              >
                Finalizar Pedido
              </button>

              {pedidoFinalizado && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-xs font-medium">
                  Pedido realizado com sucesso!
                </div>
              )}
            </form>
          </aside>

        </div>
      </div>
    </div>
  );
}