# claude-mods

Mods personals per a Claude Code.

| Mod | Què fa |
| --- | --- |
| `context-meter` | Barra damunt del prompt amb el % de context usat: verd fins al 50 %, taronja fins al 75 % i vermell a partir del 75 %, amb l'avís "Fes /compact o obre sessió nova". |

## Instal·lació

El repositori és privat: cal tenir GitHub configurat a l'ordinador (per exemple, `gh auth login`).

Al prompt d'una sessió de Claude Code al terminal:

```
/plugin install context-meter --marketplace jordipuncernau/claude-mods
```

Respon `y` per afegir el marketplace i tria l'abast (usuari o projecte).

Des d'una shell:

```bash
claude plugin install context-meter --marketplace jordipuncernau/claude-mods
```
