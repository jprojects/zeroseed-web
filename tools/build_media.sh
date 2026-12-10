#!/bin/bash
# Copia y prepara el material del juego para la web.
#   tools/build_media.sh "<carpeta del juego>" [<carpeta con capturas horizontales>]
# - Vídeos: build/promo/<clip>/<clip>_<es|en>.mp4 (1080×1920, ×5) → assets/video/<clip>_<idioma>.mp4
#   a 648×1152 (×3 exacto: el pixel art sigue nítido) y mucho más ligeros.
# - Póster de cada vídeo (un fotograma con su texto) a 216×384 (×1; el CSS lo escala sin suavizar).
# - Logotipo e icono del juego.
set -e
GAME=$1; SHOTS=$2
cd "$(dirname "$0")/.."
# clip:segundo del póster
CLIPS="trailer:0.5 no_noise:9 cough:9.5 fungus:8 horde:11 mine:7.5 fishing:9 town:6"
for spec in $CLIPS; do
	clip=${spec%%:*}; t=${spec##*:}
	for lang in es en; do
		src="$GAME/build/promo/$clip/${clip}_$lang.mp4"
		[ -f "$src" ] || { echo "falta $src"; continue; }
		ffmpeg -loglevel error -y -i "$src" -vf "scale=648:1152:flags=neighbor" -c:v libx264 -preset slow \
			-crf 26 -tune animation -c:a aac -b:a 96k -movflags +faststart "assets/video/${clip}_$lang.mp4"
		ffmpeg -loglevel error -y -ss "$t" -i "$src" -frames:v 1 -vf "scale=216:384:flags=neighbor" \
			"assets/video/${clip}_$lang.png"
		echo "$clip $lang"
	done
done
cp "$GAME/assets/sprites/ui/logo.png" assets/img/logo.png
cp "$GAME/icon.png" assets/img/icon.png
for f in PixelOperator.ttf PixelOperator-Bold.ttf PixelOperator8.ttf LICENSE.txt; do
	cp "$GAME/assets/fonts/pixel_operator/$f" assets/fonts/
done
if [ -n "$SHOTS" ]; then cp "$SHOTS"/*.png assets/img/shots/; fi
