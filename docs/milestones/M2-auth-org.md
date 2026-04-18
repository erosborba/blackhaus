# M2 — Auth, Organizações & Multi-tenant

**Status:** ⚪ Não iniciado
**Pré-requisito:** M1 completo
**Objetivo:** Autenticação, organizações, convite de usuários, roles, RLS funcional. Multi-tenancy real ponta a ponta.

---

## Critério de "pronto"

- [ ] Signup → criar organização → convidar membros → trocar de organização funciona end-to-end
- [ ] RLS impede vazamento entre organizações (testado)
- [ ] Roles (owner, manager, broker, operator) controlam acesso a ações
- [ ] Sessão persistente, refresh automático
- [ ] Logout limpa estado
- [ ] Páginas autenticadas redirecionam para login se sem sessão

---

## Tarefas

### 1. Autenticação base
- [ ] Configurar Supabase Auth (email + magic link)
- [ ] Página `/auth/login` (premium, não genérica)
- [ ] Página `/auth/signup`
- [ ] Página `/auth/callback` (magic link return)
- [ ] Middleware Next.js que protege rotas autenticadas
- [ ] Hook `useUser()` + `useOrganization()`

### 2. Onboarding
- [ ] Após signup: fluxo "criar sua primeira organização"
- [ ] Form: nome da imobiliária, slug (gerado automático), timezone, logo upload
- [ ] Cria `organization` + `organization_member` (role: owner)
- [ ] Redireciona para `/inbox`

### 3. Switcher de organização
- [ ] Componente no topbar mostrando org atual
- [ ] Dropdown com organizações do usuário + "criar nova"
- [ ] Trocar org atualiza `user_profile.default_organization_id` + cookie

### 4. Convites
- [ ] Página `/configuracoes/equipe`
- [ ] Listar membros, role, status (active, pending, removed)
- [ ] Botão "Convidar" → modal com email + role
- [ ] Email de convite com magic link contendo `invitation_id`
- [ ] Página `/auth/invite/[id]` aceita convite e adiciona à org
- [ ] Remover membro / mudar role

### 5. RLS
- [ ] Policies revisadas em todas as tabelas tenant-scoped
- [ ] Testes de isolamento: criar 2 orgs, garantir que SELECT em uma não vê dados da outra
- [ ] Service role usado APENAS em jobs/workers, nunca no cliente

### 6. Roles & permissões
- [ ] Helpers `can(user, action, resource)` em `packages/shared/permissions.ts`
- [ ] UI esconde/desabilita ações que o user não pode
- [ ] Server actions verificam role antes de executar

### 7. Página de configurações
- [ ] `/configuracoes/perfil` — avatar, nome, telefone, idioma
- [ ] `/configuracoes/organizacao` — nome, logo, timezone, settings
- [ ] `/configuracoes/equipe` — convites e membros
- [ ] `/configuracoes/integracoes` — placeholder para WhatsApp (M3)

### 8. Logout & segurança
- [ ] Logout limpa cookies, invalida sessão Supabase
- [ ] Detecção de sessão expirada → redirect para login
- [ ] Rate limiting básico em endpoints de auth (Vercel WAF ou middleware)

---

## Entregável

Vários usuários conseguem se cadastrar, criar/entrar em organizações, convidar colegas, e ver apenas dados da sua org.

---

## Notas

- Auth UI deve ser tão polida quanto o resto. Login é a primeira impressão.
- Multi-tenant é difícil de retroativar. Revisar RLS com paranoia.
