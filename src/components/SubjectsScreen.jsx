import React from 'react'

export default function SubjectsScreen({ meta, setMeta, subjects, setSubjects, onNext }) {
  function addSubject() {
    if (subjects.length >= 10) return
    const nextId = subjects.length ? Math.max(...subjects.map(s => s.id)) + 1 : 1
    setSubjects([...subjects, { id: nextId, name: '' }])
  }

  function removeSubject(id) {
    if (subjects.length === 1) return
    setSubjects(subjects.filter(s => s.id !== id))
  }

  function updateName(id, value) {
    setSubjects(subjects.map(s => s.id === id ? { ...s, name: value } : s))
  }

  const allFilled = subjects.length > 0 && subjects.every(s => typeof s.name === 'string' && s.name.trim().length > 0)
  const anyEmpty = !allFilled

  return (
    <div>
      <h2 className="title">New Homework</h2>

      <div className="meta-inputs">
        <input
          value={meta.className}
          onChange={e => setMeta({ ...meta, className: e.target.value })}
          placeholder="Class (e.g. Class IV)"
          className="field"
        />
        <input
          value={meta.day}
          onChange={e => setMeta({ ...meta, day: e.target.value })}
          placeholder="Day (e.g. Thursday)"
          className="field"
        />
        <input
          value={meta.date}
          onChange={e => setMeta({ ...meta, date: e.target.value })}
          placeholder="Date (e.g. October 9, 2025)"
          className="field"
        />
      </div>

      <div className="subjects-list">
        {subjects.map((s, idx) => {
          const isEmpty = !(s.name && s.name.trim().length > 0)
          return (
            <div key={s.id} className="subject-row">
              <div className="subject-index">{idx + 1}.</div>
              <input
                className={`field subject-name ${isEmpty ? 'field-error' : ''}`}
                value={s.name}
                onChange={e => updateName(s.id, e.target.value)}
                placeholder={`Subject name (e.g. English)`}
                aria-label={`Subject ${idx + 1} name`}
              />
              <button className="btn btn-red" onClick={() => removeSubject(s.id)} aria-label="remove">Remove</button>
            </div>
          )
        })}
      </div>

      {anyEmpty && (
        <div style={{ color: '#fecaca', marginTop: 8, marginBottom: 6, fontSize: 13 }}>
          Please fill in all subject names before continuing.
        </div>
      )}

      <div className="actions">
        <button
          className={`btn ${subjects.length >= 10 ? 'btn-disabled' : 'btn-green'}`}
          onClick={addSubject}
          disabled={subjects.length >= 10}
        >
          + Add Subject
        </button>

        {/* Next is disabled unless every subject name is non-empty */}
        <button
          className={`btn ${allFilled ? 'btn-green' : 'btn-disabled'}`}
          onClick={() => { if (allFilled) onNext() }}
          disabled={!allFilled}
        >
          Next
        </button>
      </div>

      <p className="hint">Max 10 subjects. Fill all subject names to proceed.</p>
    </div>
  )
}
