# calculadora-ios
Calculadora web inspirada no design da calculadora
do iPhone, desenvolvida com HTML, CSS e JavaScript puro.

Acesse: https://calculadora-ios.gabriellfelix01.workers.dev

# Funcionalidades

- Operações básicas: Adição, subtração, multiplicação e divisão.
- AC: Limpa a operação atual e reinicia a calculadora.
- Números decimais: Permite realizar operações utilizando números decimais.
- Histórico: Armazena e exibe as últimas operações realizadas, incluindo seus resultados.
- Suporte ao teclado: Permite utilizar o teclado para digitar números e realizar operações.
- Porcentagem (%): Ao inserir um número e pressionar o botão, retorna seu valor dividido por 100.
- Inversão de sinal (+/-): Permite inverter o sinal do primeiro número exibido na calculadora.

# Desenvolvimento do projeto

# 1. Pesquisa e planejamento

Antes de começar a desenvolver, utilizei o tempo que tinha na semana para pesquisar sobre ferramentas e conceitos que ainda tinha dúvidas, como fazer commits profissionais, como utilizar o Cloudflare para hospedar projetos etc.

Também analisei alguns projetos de outros desenvolvedores no GitHub, para ver o visual e como eles desenvolveram a estrutura do projeto, também acompanhei vídeos no YouTube para entender diferentes formas de estruturar e desenvolver uma calculadora.

Achei bem interessante pois eu vi diferentes maneiras de realizar, alguns desenvolvedores utilizando tabelas, já outros utilizando Grid Layout.

Após essas pesquisas, consegui planejar a estrutura do projeto e defini como desenvolver cada parte, já tinha uma ideia de como montar a estrutura inicial pois já recriei o visual de algumas calculadoras justamente para treinar o display grid.

# 2. HTML

No HTML, desenvolvi um container principal para organizar e centralizar a calculadora na tela. Dentro dele, dividi a estrutura em três partes:

- Display: área responsável por exibir os números digitados, as operações e os resultados.
- Botões: organizei os botões em uma estrutura que posteriormente seria estilizada com CSS Grid, mantendo o alinhamento, tamanho e espaçamento.
- Histórico: criei uma seção para armazenar e exibir as operações realizadas, permitindo sua manipulação por meio do JavaScript.

# 3. CSS

A estilização da calculadora foi tranquila no início. Organizei os botões utilizando CSS Grid, definindo linhas e colunas para montar o layout.

O desafio surgiu na responsividade, quando precisei alterar a posição dos botões sem perder a organização ao modificar a quantidade de linhas e colunas do Grid.

Foi quando utilizei a IA para eu explicar o que estava acontecendo. Ela me apresentou e explicou um método de solução, o grid template areas, no qual eu consegui adaptar os botões nos lugares certos.

# 4. JavaScript

No JavaScript, comecei pela manipulação do DOM, selecionando os elementos HTML que seriam utilizados na aplicação.

Para controlar os botões, utilizei o método forEach para percorrer todos eles e adicionar os eventos de clique de forma dinâmica, evitando a necessidade de adicionar um evento de onClick individualmente em cada botão diretamente no HTML.

Em seguida, desenvolvi a lógica das funcionalidades utilizando estruturas condicionais, que identificam qual botão foi pressionado e chamam a função correspondente à sua operação.

Durante essa etapa, encontrei algumas dificuldades com métodos que ainda não conhecia ou não utilizava com frequência. Um exemplo foi o replaceAll, que utilizei para substituir a vírgula pelo ponto durante os cálculos, mantendo a vírgula na exibição dos números, seguindo o padrão visual da calculadora do iOS.

Também precisei pesquisar sobre outros métodos, como slice, includes e replaceChildren. Para isso, consultei a documentação e utilizei o ChatGPT para esclarecer dúvidas, entender o funcionamento dos métodos e aprender diferentes formas de resolver os problemas encontrados.