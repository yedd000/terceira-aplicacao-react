# Carrinho de Compras Interativo com React e Tailwind CSS

Aplicação desenvolvida para praticar o gerenciamento de estado (`useState`), imutabilidade, manipulação de eventos e validação de formulários no React.

## Funcionalidades Implementadas

- **Parte 1 (Contador):** Controle simples de incremento, decremento e reset demonstrando o ciclo de atualização de estado.
- **Parte 2 (Carrinho de Compras):** Adição e remoção de produtos sem mutação direta do estado, cálculo dinâmico do valor total e feedback visual temporário nos botões.
- **Parte 3 (Checkout com Validação):** Formulário que impede o envio caso o nome esteja vazio, destacando o campo com borda vermelha (`border-red-500`) e exibindo mensagem de erro.

---

## Parte 4 – Reflexão

**Pergunta:** *Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?*

**Resposta:**

No React, a atualização da interface depende da detecção de mudanças no estado. Para decidir se um componente precisa ser re-renderizado, o React compara a referência de memória do estado anterior com a referência do novo estado (*shallow comparison* / comparação rasa):

1. **Por que não usar `carrinho.push(item)`:** O método `.push()` modifica o array existente diretamente na memória, mantendo exatamente a **mesma referência**. Quando passamos esse mesmo array para a função atualizadora (ex: `setCarrinho(carrinho)`), o React compara a referência antiga com a nova, vê que apontam para o mesmo endereço de memória e conclui que nada mudou — **ignorando a re-renderização da tela**. Além disso, mutações diretas quebram o histórico de estados e geram bugs difíceis de rastrear.
2. **Importância do spread operator (`[...carrinho, item]`):** O operador *spread* cria um **novo array** na memória contendo todos os elementos anteriores copiados e acrescenta o novo item ao final. Como uma nova referência de memória é gerada, o React reconhece imediatamente que o estado mudou, dispara o ciclo de re-renderização e atualiza a interface de forma previsível e segura.