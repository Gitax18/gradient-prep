import { Download, Upload } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { HOME, PageBar, TrackSwitch } from '../components/nav'
import { Modal, toast } from '../components/ui'
import { exportData, importData, resetEverything, setSettings, storageBytes, useStore, type Theme } from '../store'

interface InstallEvent extends Event {
  prompt: () => Promise<void>
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

export default function Settings() {
  const settings = useStore((s) => s.settings)
  const counts = {
    topics: useStore((s) => Object.values(s.topics).filter((t) => t.done).length),
    tasks: useStore((s) => Object.values(s.tasks).reduce((a, l) => a + l.length, 0)),
    notes: useStore((s) => Object.values(s.notes).filter(Boolean).length),
  }
  const [confirm, setConfirm] = useState(false)
  const [installEvt, setInstallEvt] = useState<InstallEvent | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const on = (e: Event) => {
      e.preventDefault()
      setInstallEvt(e as InstallEvent)
    }
    window.addEventListener('beforeinstallprompt', on)
    return () => window.removeEventListener('beforeinstallprompt', on)
  }, [])

  const download = () => {
    const blob = new Blob([exportData()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `gradient-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    toast('Backup downloaded')
  }

  const onImport = async (file: File | undefined) => {
    if (!file) return
    const err = importData(await file.text())
    toast(err ?? 'Backup restored')
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="page">
      <PageBar crumbs={[HOME, { label: 'Settings' }]} />
      <header className="page-head">
        <h1>Settings</h1>
        <p className="muted">Everything is stored in this browser only. Nothing is sent to a server.</p>
      </header>

      <section className="section">
        <div>
          <div className="setting">
            <div className="grow">
              <div style={{ fontWeight: 600 }}>Main plan</div>
              <div className="small muted">Decides what Today shows and what Plan this week adds. AI engineering is self-paced from zero; the Eval and Safety sprints are day-by-day plans for interviews on 28 Dec. System design and AWS are always in Learn.</div>
            </div>
            <TrackSwitch />
          </div>

          <div className="setting">
            <div className="grow">
              <div style={{ fontWeight: 600 }}>Theme</div>
              <div className="small muted">System follows your device setting.</div>
            </div>
            <div className="chips" role="group" aria-label="Theme">
              {(['system', 'light', 'dark'] as Theme[]).map((t) => (
                <button key={t} className="chip" aria-pressed={settings.theme === t} onClick={() => setSettings({ theme: t })}>
                  {t[0].toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="setting">
            <div className="grow">
              <div style={{ fontWeight: 600 }} id="dsa-label">
                Daily DSA hour
              </div>
              <div className="small muted">Adds a 1-hour "DSA in Python" task to every day when you plan a week.</div>
            </div>
            <button
              className="switch"
              role="switch"
              aria-checked={settings.dsaDaily}
              aria-labelledby="dsa-label"
              onClick={() => setSettings({ dsaDaily: !settings.dsaDaily })}
            />
          </div>

          <div className="setting">
            <div className="grow">
              <div style={{ fontWeight: 600 }}>Getting-started guide</div>
              <div className="small muted">Shows the short "How Gradient works" card at the top of Today.</div>
            </div>
            <button className="btn" onClick={() => { setSettings({ showGuide: true }); toast('The guide is back on Today') }} disabled={settings.showGuide}>
              {settings.showGuide ? 'Showing' : 'Show guide'}
            </button>
          </div>

          <div className="setting">
            <div className="grow">
              <div style={{ fontWeight: 600 }}>Install the app</div>
              <div className="small muted">
                {installEvt
                  ? 'Add Gradient to your home screen or dock. It works offline.'
                  : 'On iPhone: Share, then Add to Home Screen. On Mac Safari: File, then Add to Dock. In Chrome: the install icon in the address bar.'}
              </div>
            </div>
            {installEvt && (
              <button
                className="btn primary"
                onClick={async () => {
                  await installEvt.prompt()
                  setInstallEvt(null)
                }}
              >
                Install
              </button>
            )}
          </div>

          <div className="setting">
            <div className="grow">
              <div style={{ fontWeight: 600 }}>Backup</div>
              <div className="small muted">
                {plural(counts.topics, 'topic')} done, {plural(counts.tasks, 'task')}, {plural(counts.notes, 'note')} · {(storageBytes() / 1024).toFixed(1)} KB. Your data lives only in this browser. Export a backup file before clearing browser data, and import it to move to a new phone or laptop.
              </div>
            </div>
            <div className="chips">
              <button className="btn" onClick={download}>
                <Download size={16} /> Export
              </button>
              <button className="btn" onClick={() => fileRef.current?.click()}>
                <Upload size={16} /> Import
              </button>
              <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => onImport(e.target.files?.[0])} />
            </div>
          </div>
        </div>
      </section>

      <section className="danger-zone">
        <h3>Reset everything</h3>
        <p className="small">Deletes your progress, notes, saved links, chapter checks and week plans from this browser. The roadmap content stays.</p>
        <button className="btn danger" onClick={() => setConfirm(true)}>
          Reset everything
        </button>
      </section>

      <p className="tiny muted">Gradient v1.1 · Resource links checked in Dec 2026</p>

      {confirm && (
        <Modal title="Reset everything?" onClose={() => setConfirm(false)}>
          <p>
            This permanently deletes {plural(counts.topics, 'completed topic')}, {plural(counts.tasks, 'task')} and {plural(counts.notes, 'note')} on this device, plus saved links and chapter checks. Export a backup first if you might want them back.
          </p>
          <div className="modal-actions">
            <button className="btn" onClick={() => setConfirm(false)} autoFocus>
              Keep my data
            </button>
            <button
              className="btn danger"
              onClick={() => {
                resetEverything()
                setConfirm(false)
                toast('Everything was reset')
              }}
            >
              Reset everything
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
