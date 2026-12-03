
from pathlib import Path
import re
import math
from html import unescape

folder = Path("formation")

# Accepter uniquement les fichiers X.Y.html, sauf X.0.html
chapter_pattern = re.compile(r"^\d+\.(?!0\.html$)\d+\.html$")

total_words = 0
total_minutes = 0

for file in sorted(folder.glob("*.html")):

    # Ignorer les fichiers qui ne sont pas des chapitres
    if not chapter_pattern.match(file.name):
        continue

    html = file.read_text(encoding="utf-8")

    # Supprimer les blocs inutiles
    html = re.sub(
        r"<(script|style|nav|header|footer)\b[^>]*>.*?</\1>",
        " ",
        html,
        flags=re.IGNORECASE | re.DOTALL
    )

    # Extraire le contenu de l'article si disponible
    article = re.search(
        r"<article\b[^>]*>(.*?)</article>",
        html,
        flags=re.IGNORECASE | re.DOTALL
    )

    if article:
        html = article.group(1)

    # Supprimer les balises HTML
    text = re.sub(r"<[^>]+>", " ", html)

    # Décoder les caractères HTML
    text = unescape(text)

    # Compter les mots
    words = re.findall(r"\b[\w'-]+\b", text)
    word_count = len(words)

    # Calculer le temps de lecture
    reading_time = math.ceil(word_count / 180)

    # Ajouter aux totaux
    total_words += word_count
    total_minutes += reading_time

    print(f"{file.name:<20} {word_count:>5} mots | {reading_time:>2} min")

# Afficher le bilan global
print("\n" + "-" * 45)
print(f"Nombre total de mots : {total_words:,}")
print(f"Temps de lecture total : {total_minutes} minutes")
print(f"Soit environ : {total_minutes // 60}h{total_minutes % 60:02d}")
print("-" * 45)
