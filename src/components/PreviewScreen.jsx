import React, { useState, useMemo } from 'react'
import { saveAs } from 'file-saver'
import { generatePdfBlob } from '../lib/PdfGenerator'

export default function PreviewScreen({ meta = {}, subjects = [], classworks = [], homeworks = [], onEdit }) {
  const [loading, setLoading] = useState(false)

  const normalizedRows = useMemo(() => {
    return subjects.map((s, idx) => {
      const subj = (s.name ?? '').trim()
      const cwText = (classworks?.[idx]?.text ?? '').trim()
      const hwText = (homeworks?.[idx]?.text ?? '').trim()
      return {
        subject: subj === '' ? '—' : subj,
        cw: cwText === '' ? '—' : cwText,
        hw: hwText === '' ? '—' : hwText
      }
    })
  }, [subjects, classworks, homeworks])

  function makeFilename() {
    const now = new Date()
    const pad = n => String(n).padStart(2, '0')
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
    return `homework_${stamp}.pdf`
  }

  async function downloadPdf() {
    setLoading(true)
    try {
      const blob = await generatePdfBlob({ meta, rows: normalizedRows })
      saveAs(blob, makeFilename())
    } catch (err) {
      console.error('PDF generation failed', err)
      alert('Failed to generate PDF. See console for details.')
    } finally {
      setLoading(false)
    }
  }

  async function sharePdf() {
    setLoading(true)
    try {
      const blob = await generatePdfBlob({ meta, rows: normalizedRows })
      const fileName = makeFilename()
      const file = new File([blob], fileName, { type: 'application/pdf' })

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Homework sheet', text: 'Homework sheet' })
      } else {
        saveAs(blob, fileName)
        alert('Sharing not available, downloaded instead.')
      }
    } catch (err) {
      console.error('Share failed', err)
      alert('Share failed. See console for details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="preview-header">
        <h2 className="title">Preview</h2>
        <div className="preview-meta">{meta.className} — {meta.day} — {meta.date}</div>
      </div>

      <div className="preview-box">
        <table className="preview-table">
          <thead>
            <tr className="thead-row">
              <th className="col-subject">Subject</th>
              <th className="col-cw">C.W.</th>
              <th className="col-hw">H.W.</th>
            </tr>
          </thead>
          <tbody>
            {normalizedRows.map((r, idx) => (
              <tr key={idx} className="tbody-row">
                <td className="cell-subject">{r.subject}</td>
                <td className="cell">{r.cw}</td>
                <td className="cell">{r.hw}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="actions">
        <button onClick={onEdit} className="btn btn-gray">Edit</button>
        <button onClick={downloadPdf} className="btn btn-green" disabled={loading}>{loading ? 'Generating...' : 'Save to device'}</button>
        <button onClick={sharePdf} className="btn btn-blue" disabled={loading}>{loading ? 'Preparing...' : 'Share'}</button>
      </div>
    </div>
  )
}
