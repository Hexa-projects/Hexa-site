"""Comprime os folhetos PDF da Hexamedical para public/media/folhetos/.

Uso: python -I scripts/comprimir-folhetos.py "<pasta FOLHETOS>" [pasta de saída]

A pasta de origem é a "FOLHETOS (HEXAMEDICAL E FUTUREMED)" do OneDrive de 2026-12-16
(fora do repositório). Só os folhetos da marca Hexamedical são lidos. Cada arquivo sai
com imagens reamostradas (dpi_target 150, qualidade 75) e, se ainda passar de 6 MB,
com dpi_target 110. Imprime o tamanho final no formato usado em `sizeLabel`.
"""
import sys
from pathlib import Path

import pymupdf

LIMITE = 6 * 1024 * 1024
RM = "RESSONÂNCIA MAGNÉTICA"
HUMANA = Path("LINHA HUMANA") / "HEXAMEDICAL" / RM
VET = Path("LINHA VETERINÁRIA") / "HEXAMEDICAL" / RM

# (caminho relativo à pasta de origem, nome final em public/media/folhetos)
FOLHETOS = [
    (HUMANA / "FOL_RM_ESAOTE_O-SCAN-SMART_REV00_2026_12_11.pdf", "o-scan-smart.pdf"),
    (HUMANA / "FOL_RM_ESAOTE_S-SCAN-OPEN_REV00_2026_12_11.pdf", "s-scan-open.pdf"),
    (HUMANA / "FOL_RM_ESAOTE_G-SCAN_REV00_2026_05_04.pdf", "g-scan-open.pdf"),
    (HUMANA / "FOL_RM_ESAOTE_MAGNIFICO-OPEN_REV00_2026_12_11.pdf", "magnifico-open.pdf"),
    (VET / "FOL_RM_ESAOTE_MAGNIFICO-VET_REV00_2026_12_11.pdf", "magnifico-vet.pdf"),
    (VET / "FOL_RM_ESAOTE_O-SCAN-VET_REV00_2026_12_11.pdf", "o-scan-vet.pdf"),
    (VET / "FOL_RM_ESAOTE_VET-MR_GRANDE_ELITE_REV00_2026_12_11.pdf", "vet-mr-grande-elite.pdf"),
    (
        Path("INTELIGÊNCIA ARTIFICIAL") / "HEXAMEDICAL" / "FOL_HEXAI_SWIFTMR_REV00_2026_05_04.pdf",
        "swiftmr.pdf",
    ),
]


def comprimir(origem: Path, destino: Path, dpi_target: int) -> None:
    doc = pymupdf.open(origem)
    # Dados privados do Illustrator (PieceInfo/AIPDFPrivateData): só servem para reabrir o arquivo no editor
    # e chegam a 75 MB num folheto de 2 páginas. Não afetam a renderização.
    for xref in range(1, doc.xref_length()):
        if "PieceInfo" in doc.xref_get_keys(xref):
            doc.xref_set_key(xref, "PieceInfo", "null")
    doc.rewrite_images(dpi_threshold=200, dpi_target=dpi_target, quality=75)
    doc.save(destino, garbage=4, deflate=True)
    doc.close()


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    base = Path(sys.argv[1])
    saida = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parent.parent / "public" / "media" / "folhetos"
    saida.mkdir(parents=True, exist_ok=True)
    for relativo, nome in FOLHETOS:
        destino = saida / nome
        comprimir(base / relativo, destino, 150)
        if destino.stat().st_size > LIMITE:
            comprimir(base / relativo, destino, 110)
        mb = destino.stat().st_size / (1024 * 1024)
        print(f"{nome}: " + f"{mb:.1f}".replace(".", ",") + " MB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
