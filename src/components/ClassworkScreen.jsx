import React from 'react'

export default function ClassworkScreen({ subjects, values = [], setValues, onBack, onNext }) {
  React.useEffect(() => {
    if (!values || values.length !== subjects.length) {
      setValues(subjects.map((s, idx) => ({ id: s.id, text: values?.[idx]?.text ?? '' })))
    }
  }, [subjects.length])

  function update(idx, text) {
    const next = values && values.length === subjects.length ? [...values] : subjects.map((s) => ({ id: s.id, text: '' }))
    next[idx] = { ...next[idx], text }
    setValues(next)
  }

  return (
    <div>
      <h2 className="title">Classwork</h2>

      <div className="stack">
        {subjects.map((s, idx) => (
          <div key={s.id} className="stack-item two-col">
            <div className="label-col">
              <label className="label">Classwork for</label>
              <div className="label-subject">{s.name || `Subject ${idx + 1}`}</div>
            </div>

            <div className="input-col">
              <textarea
                value={values[idx]?.text ?? ''}
                onChange={e => update(idx, e.target.value)}
                className="textarea roomy"
                placeholder="Enter classwork details (you can leave blank)"
                aria-label={`Classwork for ${s.name || `Subject ${idx + 1}`}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="actions">
        <button className="btn btn-gray" onClick={onBack}>Back</button>
        <button className="btn btn-green" onClick={onNext}>Next: Homework</button>
      </div>
    </div>
  )
}
