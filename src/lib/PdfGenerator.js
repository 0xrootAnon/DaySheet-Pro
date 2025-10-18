import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

export async function generatePdfBlob({ meta = {}, rows = [] }) {
  try {
    const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true })

    const margin = 40
    const yStart = 60

    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    doc.text(meta.className || 'Class', margin, yStart)

    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    const headerRight = `${meta.day || ''}${meta.day && meta.date ? ' — ' : ''}${meta.date || ''}`
    doc.text(headerRight, doc.internal.pageSize.getWidth() - margin, yStart, { align: 'right' })

    const head = [['Subject', 'C.W.', 'H.W.']]
    const body = rows.map(r => [r.subject ?? '', r.cw ?? '', r.hw ?? ''])

    const tableColumnStyles = {
      0: { cellWidth: 140 }, 
      1: { cellWidth: 200 }, 
      2: { cellWidth: 200 }  
    }

    const autoTableOptions = {
      startY: yStart + 24,
      head: head,
      body: body,
      styles: { font: 'helvetica', fontSize: 11, cellPadding: 6 },
      headStyles: { fillColor: [196, 142, 57], textColor: 255, halign: 'center' },
      columnStyles: tableColumnStyles,
      theme: 'grid'
    }

    if (typeof doc.autoTable === 'function') {
      doc.autoTable(autoTableOptions)
    } else if (typeof autoTable === 'function') {
      autoTable(doc, autoTableOptions)
    } else {
      throw new Error('jspdf-autotable is not available (neither doc.autoTable nor autoTable(doc, ...) found).')
    }

    return doc.output('blob')
  } catch (err) {
    console.error('generatePdfBlob error:', err)
    console.error('jsPDF available:', typeof jsPDF !== 'undefined')
    console.error('autoTable import type:', typeof autoTable)
    throw err
  }
}
