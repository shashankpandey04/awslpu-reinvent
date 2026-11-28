import QRCode from "qrcode"

export function generateQrMatrix(text: string): boolean[][] {
  const clean = text?.trim()
  if (!clean) return []

  try {
    const qr = QRCode.create(clean, {
      errorCorrectionLevel: "M"
    })
    const size = qr.modules.size
    const matrix: boolean[][] = []

    for (let r = 0; r < size; r++) {
      const row: boolean[] = []
      for (let c = 0; c < size; c++) {
        row.push(Boolean(qr.modules.get(r, c)))
      }
      matrix.push(row)
    }

    return matrix
  } catch (err) {
    console.error("Failed to generate QR matrix:", err)
    return []
  }
}

export function generateQrSvgPath(matrix: boolean[][]): string {
  const size = matrix.length
  let path = ""
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) {
        path += `M${c},${r}h1v1h-1z `
      }
    }
  }
  return path.trim()
}
