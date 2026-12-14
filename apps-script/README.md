# Projeto Apps Script

Esta pasta contém os arquivos sincronizados com o projeto no Apps Script.
Edite `Código.js` para alterar o código de encaminhamento. O arquivo
`encaminhar_emails.gs`, na pasta superior, é uma cópia separada e não é
sincronizado pelo clasp.

## Sincronização

No PowerShell, entre nesta pasta e autentique-se com a conta que tem acesso
ao projeto:

```powershell
Set-Location '.\apps-script'
clasp login
clasp status
```

O arquivo `.clasp.json` associa esta pasta ao projeto e fica somente na
máquina local. Em outra máquina, instale o clasp e crie esse arquivo nesta
pasta, usando o ID do projeto Apps Script:

```json
{
  "scriptId": "ID_DO_PROJETO",
  "rootDir": ""
}
```

- `clasp pull` baixa os arquivos do Apps Script e pode sobrescrever alterações
  locais. Salve ou registre suas alterações no Git antes de usá-lo.
- `clasp push` envia os arquivos locais e pode sobrescrever alterações feitas
  no editor do Apps Script, inclusive em outros arquivos do projeto. Antes de
  enviar, confira o estado remoto e os arquivos listados por `clasp status`.
- `git status`, `git add`, `git commit` e `git push` controlam a cópia no
  GitHub; não sincronizam o Apps Script.

O projeto contém outras funções chamadas `myFunction` nos arquivos existentes.
Use nomes únicos para evitar executar uma função diferente da pretendida.
