<!--
Título do PR no padrão Conventional Commits (o CI valida):
  feat(services): add PATCH /services/:id
  fix(orders): recalculate total when an item is removed

Branch: feature/<assunto> → develop · release/<versão> → main · hotfix/<assunto> → main
-->

## O que muda

<!-- Uma ou duas frases: o que esta mudança entrega e por quê. -->

## Entrega

- **Entrega:** <!-- 1 a 7, ou "CI", "hotfix" -->
- **Critérios de aceite cobertos:**
  - [ ] <!-- copie do documento do projeto os critérios que este PR cumpre -->

## Tipo de mudança

- [ ] `feat`: nova funcionalidade
- [ ] `fix`: correção de bug
- [ ] `refactor`: mudança interna, sem alterar comportamento
- [ ] `test`: só testes
- [ ] `docs` / `chore` / `ci` / `build`
- [ ] **Quebra o contrato da API** (marcado com `!` e rodapé `BREAKING CHANGE:`)

## Como testar

<!-- Passos ou requests para conferir. Exemplo:

curl -i -X POST localhost:3000/services \
  -H "content-type: application/json" \
  -d '{"name":"Copping","priceCents":7000}'
# esperado: 201 com o serviço criado
-->

## Exemplos de request e response

<!-- Para rotas novas ou alteradas: um caso de sucesso e um de erro. -->

## Checklist

- [ ] CI verde
- [ ] Cada critério de aceite verificado pelos passos de "Como testar" (testes automatizados a partir da Entrega 4)
- [ ] Erros seguem o contrato (`{ error: { code, message } }` e status HTTP certo)
- [ ] Nomes em inglês; dinheiro em centavos inteiros
- [ ] Migrations geradas e versionadas (quando mudou o schema)
- [ ] Documentação OpenAPI atualizada (quando mudou uma rota)
- [ ] Revisei meu próprio diff antes de abrir o PR
