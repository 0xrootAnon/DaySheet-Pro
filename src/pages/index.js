import React from 'react'
import { useState } from 'react'
import Logo from '../components/Logo'
import SubjectsScreen from '../components/SubjectsScreen'
import ClassworkScreen from '../components/ClassworkScreen'
import HomeworkScreen from '../components/HomeworkScreen'
import PreviewScreen from '../components/PreviewScreen'
import Footer from '../components/Footer'

export default function Home() {
  const [step, setStep] = useState('subjects') 

  const [meta, setMeta] = useState({ className: 'Class IV', day: '', date: '' })
  const [subjects, setSubjects] = useState([{ id: 1, name: '' }])
  const [classworks, setClassworks] = useState([])
  const [homeworks, setHomeworks] = useState([])

  function padArrayToSubjects(arr) {
    return subjects.map((s, idx) => {
      if (!arr || !arr[idx]) return { id: s.id, text: '' }
      return { id: s.id, text: (arr[idx].text ?? '') }
    })
  }

  function goToClasswork() {
    setClassworks(prev => padArrayToSubjects(prev))
    setStep('classwork')
  }
  function goToHomework() {
    setHomeworks(prev => padArrayToSubjects(prev))
    setStep('homework')
  }
  function goToPreview() {
    setStep('preview')
  }

  return (
    <div className="page-root">
      <div className="container">
        <header className="header">
          <Logo />
          <div className="meta-right">
            <div className="meta-class">{meta.className}</div>
            <div className="meta-sub">DaySheetPro</div>
          </div>
        </header>

        <main className={`card animate-${step}`}>
          {step === 'subjects' && (
            <SubjectsScreen
              meta={meta}
              setMeta={setMeta}
              subjects={subjects}
              setSubjects={setSubjects}
              onNext={goToClasswork}
            />
          )}

          {step === 'classwork' && (
            <ClassworkScreen
              subjects={subjects}
              values={classworks}
              setValues={setClassworks}
              onBack={() => setStep('subjects')}
              onNext={goToHomework}
            />
          )}

          {step === 'homework' && (
            <HomeworkScreen
              subjects={subjects}
              values={homeworks}
              setValues={setHomeworks}
              onBack={() => setStep('classwork')}
              onNext={goToPreview}
            />
          )}

          {step === 'preview' && (
            <PreviewScreen
              meta={meta}
              subjects={subjects}
              classworks={classworks}
              homeworks={homeworks}
              onEdit={() => setStep('subjects')}
            />
          )}
        </main>
        <div style={{ marginTop: 20 }}>
          <Footer />
        </div>
      </div>
    </div>
  )
}
