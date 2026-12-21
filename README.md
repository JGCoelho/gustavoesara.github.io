# Site de Casamento — Sara & Gustavo

Site estático do casamento de Sara & Gustavo.

🔗 Site ao vivo: https://jgcoelho.github.io/gustavoesara.github.io/

## Estrutura

```
index.html
styles.css
js/
  motion.js   # divisores animados e reveal ao rolar
  copy.js     # copiar informações do evento e código Pix
fonts/
  romance-delighter.ttf
images/
```

## Seções

- **Início**: logo, nomes do casal, foto das mãos, convite e nomes dos pais
- **Informações**: local, data, horário, botão de copiar e mapa
- **RSVP**: confirmação de presença por WhatsApp, com restrição para convidados da família
- **Presentes aos Noivos**: texto explicativo, QR Code Pix e código Pix copiável
- **Rodapé**: navegação

## Tecnologias

- HTML, CSS e JavaScript puro
- Tailwind CSS via CDN (sem build step)
- Google Fonts (Great Vibes, Playfair Display e Inter)
- Romance Delighter (fonte local, uso pessoal)
- GitHub Pages

## Observações

- O movimento respeita `prefers-reduced-motion`.
- O QR Code Pix fica em `images/qrcode-pix.png` e o código copiável correspondente em `js/copy.js`.
- A fonte Romance Delighter é licenciada apenas para uso pessoal.
- Arquivos `.env` são locais do dispositivo e não devem ser versionados.
