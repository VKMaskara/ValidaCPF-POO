Validador de CPF em JavaScript (POO)
Este projeto consiste em uma ferramenta robusta para validação de números de CPF (Cadastro de Pessoas Físicas), desenvolvida como um exercício prático de Programação Orientada a Objetos (POO) em JavaScript. O objetivo principal foi converter uma lógica anteriormente estruturada em funções para o padrão moderno de classes do ES6+.

🚀 Tecnologias e Conceitos Aplicados
Neste projeto, foram aplicados conceitos avançados de manipulação de objetos e lógica algorítmica:

Classes (ES6+): Estruturação do código em um modelo de classe para melhor organização e reutilização.

Encapsulamento com Object.defineProperty: Utilização de um Getter para garantir que o CPF seja tratado (removendo pontos e traços) automaticamente sempre que for acessado.

Manipulação de Protótipos (Prototypes): Os métodos de validação foram anexados ao protótipo da classe, otimizando o uso de memória, já que todas as instâncias compartilham os mesmos métodos.

Lógica de Redução (Array.reduce): Implementação do cálculo dos dígitos verificadores utilizando acumuladores, garantindo um código limpo e funcional.

Expressões Regulares (RegEx): Limpeza eficiente de caracteres não numéricos.

------------------------------------------------------------------
🛠️ Como Funciona o Código
A classe ValidaCPF recebe uma string (com ou sem formatação) e realiza os seguintes passos:

Limpeza: Remove qualquer caractere que não seja número.

Verificação de Sequência: Filtra CPFs com números repetidos (ex: 111.111.111-11), que são considerados inválidos pelos algoritmos oficiais.

Cálculo de Dígitos:

Gera o primeiro dígito verificador com base nos 9 primeiros números.

Gera o segundo dígito verificador com base nos 9 números iniciais + o primeiro dígito gerado.

Comparação Final: O CPF gerado internamente é comparado com o CPF enviado pelo usuário.

----------------------------------------------------------------------
💻 Exemplo de Uso
JavaScript

// Importe ou cole a classe ValidaCPF
const cpfTeste = new ValidaCPF('176.784.288-04');

if (cpfTeste.validar()) {
    console.log('CPF é válido!');
} else {
    console.log('CPF é inválido!');
}
---------------------------------------------------------------------------
📝 Estrutura de Métodos
Método,            Descrição
constructor(),     Inicializa o objeto e define o getter cpfLimpo.
validar(),         Método principal que orquestra a validação e retorna true ou false.
gerarDigito(),     Contém a lógica matemática (algoritmo do módulo 11) para criar os dígitos.
isSequencia(),     Verifica se o CPF enviado é uma sequência de números idênticos.
---------------------------------------------------------------------------
