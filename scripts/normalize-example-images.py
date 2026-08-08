from __future__ import annotations

import io
import math
import subprocess
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
TARGET_AREA = 1024 * 1024
SIZE_MULTIPLE = 16
EXAMPLE_DIRS = [ROOT / "public/qualitative", ROOT / "public/showcase"]


def normalized_size(width: int, height: int) -> tuple[int, int]:
    scale = math.sqrt(TARGET_AREA / (width * height))
    ideal_width = width * scale
    ideal_height = height * scale
    base_width = max(1, round(ideal_width / SIZE_MULTIPLE))
    base_height = max(1, round(ideal_height / SIZE_MULTIPLE))
    source_ratio = width / height

    candidates: list[tuple[float, float, int, int]] = []
    for width_step in range(max(1, base_width - 12), base_width + 13):
        for height_step in range(max(1, base_height - 12), base_height + 13):
            candidate_width = width_step * SIZE_MULTIPLE
            candidate_height = height_step * SIZE_MULTIPLE
            area_error = abs(math.log((candidate_width * candidate_height) / TARGET_AREA))
            ratio_error = abs(math.log((candidate_width / candidate_height) / source_ratio))
            candidates.append(
                (
                    max(area_error, 1.5 * ratio_error),
                    area_error + 1.5 * ratio_error,
                    candidate_width,
                    candidate_height,
                )
            )

    _, _, target_width, target_height = min(candidates)
    return target_width, target_height


def load_original(path: Path) -> Image.Image:
    relative_path = path.relative_to(ROOT).as_posix()
    original = subprocess.run(
        ["git", "show", f"HEAD:{relative_path}"],
        cwd=ROOT,
        check=False,
        capture_output=True,
    )
    if original.returncode == 0 and original.stdout:
        with Image.open(io.BytesIO(original.stdout)) as image:
            return image.copy()
    with Image.open(path) as image:
        return image.copy()


def main() -> None:
    paths = sorted(path for directory in EXAMPLE_DIRS for path in directory.rglob("*.webp"))
    max_area_error = 0.0
    max_ratio_error = 0.0

    for path in paths:
        with load_original(path) as image:
            source_width, source_height = image.size
            target_width, target_height = normalized_size(source_width, source_height)
            source_ratio = source_width / source_height
            target_ratio = target_width / target_height
            max_area_error = max(
                max_area_error,
                abs((target_width * target_height) - TARGET_AREA) / TARGET_AREA,
            )
            max_ratio_error = max(
                max_ratio_error,
                abs(target_ratio - source_ratio) / source_ratio,
            )
            resized = image.resize((target_width, target_height), Image.Resampling.LANCZOS)
            resized.save(path, "WEBP", quality=90, method=4)

    print(f"normalized={len(paths)}")
    print(f"max_area_error={max_area_error:.4%}")
    print(f"max_aspect_ratio_error={max_ratio_error:.4%}")


if __name__ == "__main__":
    main()
