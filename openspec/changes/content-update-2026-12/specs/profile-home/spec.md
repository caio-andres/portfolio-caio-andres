# Spec Delta

## MODIFIED Requirements

### Requirement: Hero identifica a pessoa sem depender de JavaScript
A página inicial SHALL exibir no hero o nome "Caio André", o cargo e a empresa atuais em texto corrido e as áreas de foco. O hero MUST NOT usar sintaxe de código (como `<`, `/>` ou `prop="valor"`). O nome completo MUST estar presente no HTML entregue pelo servidor (h1), mesmo que uma animação de digitação seja exibida.

#### Scenario: HTML do servidor contém o nome
- **WHEN** a página `/` é requisitada sem executar JavaScript
- **THEN** o documento contém um único `h1` com o texto "Caio André"
- **AND** o hero contém "Engenheiro de Software no Itaú Unibanco"

#### Scenario: Movimento reduzido
- **WHEN** o visitante tem `prefers-reduced-motion: reduce`
- **THEN** o nome aparece completo, sem animação de digitação

### Requirement: Atalhos do hero para as frentes principais
O hero SHALL exibir cartões para Servidor dos Programadores, Itaú Unibanco e Criador de Conteúdo. O cartão da comunidade MUST levar para `/comunidade`.

#### Scenario: Cartão da comunidade
- **WHEN** o visitante ativa o cartão "Servidor dos Programadores"
- **THEN** o navegador vai para `/comunidade`

## ADDED Requirements

### Requirement: Redes de conteúdo no hero
O hero SHALL deixar claro que o Caio cria conteúdo sobre tecnologia e SHALL exibir links para YouTube, Instagram e TikTok, abrindo em nova aba com `noopener noreferrer`.

#### Scenario: Links das redes
- **WHEN** a página `/` é exibida
- **THEN** a lista "Redes de conteúdo" tem três links, para youtube.com, instagram.com e tiktok.com

## REMOVED Requirements

### Requirement: Seção "agora"
**Reason**: o dono pediu para retirar a seção.
**Migration**: nenhuma; o conteúdo relevante foi para a bio.
