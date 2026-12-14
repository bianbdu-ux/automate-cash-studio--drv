# Security Specification — Phase 0: Payload-First Security TDD

## 1. Data Invariants
1. **Authentication & Verified Email Gate**: Nenhuma operação de leitura ou escrita em `/workspaces`, `/skills`, `/agents`, `/graph_nodes`, `/channels`, `/scripts` ou `/avatars` é permitida sem `request.auth != null` e `request.auth.token.email_verified == true`.
2. **Strict Tenant Isolation**: Todo documento pertence exclusivamente ao `ownerId == request.auth.uid`. Em `/workspaces/{workspaceId}`, o próprio ID do documento deve ser idêntico a `request.auth.uid`.
3. **No Blanket List Queries**: Toda regra `allow list` exige `resource.data.ownerId == request.auth.uid` diretamente na regra do servidor, impedindo enumeração de documentos de outros usuários.
4. **Relational Integrity on Scripts & Avatars**: Um documento em `/scripts/{scriptId}` ou `/avatars/{avatarId}` só pode ser criado se `/channels/$(incoming().channelId)` existir e pertencer ao mesmo `request.auth.uid`.
5. **Temporal & Identity Immutability**: Na criação `createdAt == request.time && updatedAt == request.time`; na atualização `updatedAt == request.time`, `createdAt == existing().createdAt` e `ownerId == existing().ownerId`.
6. **Strict Schema & Bounded Arrays**: Chaves extras ("Shadow/Ghost fields") são rejeitadas via `keys().hasAll(...) && keys().hasOnly(...)` e `affectedKeys().hasOnly(...)`. Toda string e lista possui limite estrito `.size() <= MAX`.

## 2. The "Dirty Dozen" Adversarial Payloads (Todos devem retornar PERMISSION_DENIED)
1. **Unauthenticated Write**: `POST /skills/sk_1` com `auth = null`.
2. **Unverified Email Spoof**: `POST /skills/sk_1` com `auth.uid = 'u1'`, `email_verified = false`.
3. **Identity Spoofing on Create**: Usuário `u1` tenta criar `/channels/ch_1` com `ownerId: 'u2'`.
4. **Shadow/Ghost Field Injection**: Criação em `/skills/sk_1` contendo campo extra `{ ..., isAdmin: true }`.
5. **ID Poisoning**: Criação em `/agents/bad..id$$$` ou ID com mais de 128 caracteres.
6. **Client Timestamp Forgery**: Criação em `/channels/ch_1` com `createdAt` diferente de `request.time`.
7. **Owner Mutation on Update**: `UPDATE /channels/ch_1` alterando `ownerId` de `u1` para `u2`.
8. **CreatedAt Tampering on Update**: `UPDATE /skills/sk_1` alterando `createdAt` original.
9. **Value Poisoning on Update**: `UPDATE /skills/sk_1` enviando `markdownContent` com número `99999` ou string acima de `20000` chars.
10. **Orphaned Script Creation**: Criação em `/scripts/sc_1` apontando para `channelId: 'inexistente'` ou canal pertencente a `u2`.
11. **Cross-Tenant List Scraping**: Usuário `u1` executa `list` irrestrito em `/channels` sem filtro `where('ownerId', '==', 'u1')`.
12. **Array Overflow Attack**: Criação em `/channels/ch_1` com array `platforms` contendo 50 itens (acima do limite de 6).
