# zeroseed.net

La web de **Zero Seed**: una sola página estática (HTML, CSS y JS sin dependencias) publicada con GitHub Pages en https://jprojects.github.io/zeroseed-web/ (y, cuando esté el dominio, en https://zeroseed.net: en *Settings → Pages* se pone `zeroseed.net` como dominio propio, lo que crea el archivo `CNAME`).

- `index.html`: la página, con los textos en español.
- `js/main.js`: los textos en inglés (`EN`), el cambio de idioma y las direcciones de las redes (`SOCIAL`).
- `css/style.css`: estilos con la paleta y la fuente del juego.
- `assets/`: logotipo, capturas, vídeos y fuentes, sacados del juego con `tools/build_media.sh`.

## Actualizar los vídeos

Después de montar los clips en el juego (`promo/compose.py`):

```bash
tools/build_media.sh "/ruta/al/juego" [carpeta con capturas de 480×270]
```

Para añadir un clip, ponlo en `CLIPS` del script, añade su `<figure>` en `index.html` y su título en `EN`.

## Probar en local

```bash
python3 -m http.server 8000
```

y abre http://localhost:8000.
