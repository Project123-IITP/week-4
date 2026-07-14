import { jsPDF } from 'jspdf'

/**
 * Renders the generated cover letter into a simple, clean single-column
 * PDF and triggers a browser download (bonus feature).
 */
export function downloadLetterAsPdf(letterText, candidateName) {
  const doc = new jsPDF({ unit: 'pt', format: 'letter' })

  const marginX = 72 // 1 inch
  const marginTop = 72
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const usableWidth = pageWidth - marginX * 2
  const lineHeight = 16

  doc.setFont('times', 'normal')
  doc.setFontSize(11.5)

  const paragraphs = letterText.split(/\n{2,}/)
  let cursorY = marginTop

  paragraphs.forEach((paragraph, index) => {
    const lines = doc.splitTextToSize(paragraph.trim(), usableWidth)

    lines.forEach((line) => {
      if (cursorY > pageHeight - marginTop) {
        doc.addPage()
        cursorY = marginTop
      }
      doc.text(line, marginX, cursorY)
      cursorY += lineHeight
    })

    // Space between paragraphs
    if (index < paragraphs.length - 1) {
      cursorY += lineHeight * 0.6
    }
  })

  const safeName = (candidateName || 'cover-letter').trim().replace(/\s+/g, '-').toLowerCase()
  doc.save(`${safeName}-cover-letter.pdf`)
}
