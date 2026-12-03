import os
import subprocess


def get_video_duration(file_path):
    try:
        result = subprocess.run(
            [
                "ffprobe",
                "-v", "error",
                "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1",
                file_path
            ],
            capture_output=True,
            text=True,
            check=True
        )

        return float(result.stdout.strip())

    except (subprocess.CalledProcessError, ValueError, FileNotFoundError) as e:
        print(f"Erreur avec {file_path} : {e}")
        return None


def format_duration(seconds):
    minutes = int(seconds) // 60
    secs = int(seconds) % 60
    return f"{minutes} min {secs} sec"


def main():

    # Chemin automatique vers ../formation/videos
    folder = os.path.join("formation", "videos")

    if not os.path.isdir(folder):
        print(f"Dossier introuvable : {os.path.abspath(folder)}")
        return

    total_seconds = 0
    video_count = 0

    print(f"\nAnalyse des vidéos dans : {os.path.abspath(folder)}\n")
    print("-" * 75)

    # Parcourir tous les fichiers MP4, y compris les sous-dossiers
    for root, _, files in os.walk(folder):

        for file in sorted(files):

            if file.lower().endswith(".mp4"):

                file_path = os.path.join(root, file)
                duration = get_video_duration(file_path)

                if duration is None:
                    continue

                video_count += 1
                total_seconds += duration

                print(
                    f"{file:<45} "
                    f"{int(duration):>6} sec | "
                    f"{format_duration(duration)}"
                )

    # Résultat final
    total_seconds = int(total_seconds)

    print("\n" + "=" * 75)
    print(f"Nombre total de vidéos : {video_count}")
    print(f"Durée totale en secondes : {total_seconds}")
    print(f"Durée totale : {format_duration(total_seconds)}")
    print("=" * 75)


if __name__ == "__main__":
    main()
