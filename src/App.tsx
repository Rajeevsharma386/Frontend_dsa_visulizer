import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, ArrowDownUp, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, CircleHelp, GitBranch, Gauge, Network, Pause, Play, RotateCcw, Search, Shuffle, Sparkles, TerminalSquare } from 'lucide-react'
import { Algorithm, getAlgorithms, getApiHealth } from './api'
import { binarySearchSteps, bubbleSortSteps, linearSearchSteps, Step } from './algorithms'
import TreeVisualizer from './TreeVisualizer'
import GraphVisualizer from './GraphVisualizer'

type Section = 'Sorting' | 'Searching' | 'Trees' | 'Graphs'
const defaults: Algorithm[] = [
  { slug: 'bubble-sort', name: 'Bubble Sort', category: 'Sorting', description: 'Repeatedly compare adjacent values and swap them when they are out of order.', time_complexity: 'O(n²)', space_complexity: 'O(1)' },
  { slug: 'linear-search', name: 'Linear Search', category: 'Searching', description: 'Check each item in sequence until the target is found.', time_complexity: 'O(n)', space_complexity: 'O(1)' },
  { slug: 'binary-search', name: 'Binary Search', category: 'Searching', description: 'Repeatedly halve a sorted search range to find a target.', time_complexity: 'O(log n)', space_complexity: 'O(1)' },
  { slug: 'binary-search-tree', name: 'Binary Search Tree', category: 'Trees', description: 'Organize values in nodes so smaller values go left and larger values go right.', time_complexity: 'O(log n) average', space_complexity: 'O(n)' },
  { slug: 'breadth-first-search', name: 'Breadth-First Search', category: 'Graphs', description: 'Visit graph nodes level by level using a queue.', time_complexity: 'O(V + E)', space_complexity: 'O(V)' },
]
const icons = { Sorting: ArrowDownUp, Searching: Search, Trees: GitBranch, Graphs: Network }

export default function App() {
  const [section, setSection] = useState<Section>('Sorting')
  const [algorithm, setAlgorithm] = useState('bubble-sort')
  const [algorithms, setAlgorithms] = useState<Algorithm[]>(defaults)
  const [apiOnline, setApiOnline] = useState(false)
  const [input, setInput] = useState('40, 10, 30, 20, 50')
  const [target, setTarget] = useState('30')
  const [speed, setSpeed] = useState(650)
  const [steps, setSteps] = useState<Step[]>(bubbleSortSteps([40, 10, 30, 20, 50]))
  const [stepIndex, setStepIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    getAlgorithms().then(data => { if (data.length) setAlgorithms(data) }).catch(() => {})
    getApiHealth().then(setApiOnline)
    return () => window.clearInterval(timer.current)
  }, [])

  const current = algorithms.find(a => a.slug === algorithm) ?? defaults.find(a => a.slug === algorithm) ?? defaults[0]
  const step = steps[Math.min(stepIndex, steps.length - 1)]
  const values = step?.values ?? []
  const max = Math.max(1, ...values)
  const categories: Section[] = ['Sorting', 'Searching', 'Trees', 'Graphs']
  const filtered = useMemo(() => algorithms.filter(a => a.category.toLowerCase() === section.toLowerCase()), [algorithms, section])

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      setStepIndex(i => {
        if (i >= steps.length - 1) { setPlaying(false); return i }
        return i + 1
      })
    }, speed)
    return () => window.clearInterval(timer.current)
  }, [playing, speed, steps.length])

  useEffect(() => {
    if (stepIndex >= steps.length - 1) setPlaying(false)
  }, [stepIndex, steps.length])

  function parseInput() {
    const nums = input.split(/[,\s]+/).filter(Boolean).map(Number)
    if (!nums.length || nums.some(n => !Number.isFinite(n))) {
      window.alert('Enter numbers separated by commas, for example: 8, 3, 12, 5')
      return null
    }
    if (nums.length > 60) { window.alert('Please use 60 numbers or fewer for a clear visualization.'); return null }
    return nums
  }

  function buildSteps(slug = algorithm) {
    const nums = parseInput()
    if (!nums) return
    const targetNum = Number(target)
    let next: Step[]
    if (slug === 'bubble-sort') next = bubbleSortSteps(nums)
    else if (slug === 'linear-search') next = linearSearchSteps(nums, targetNum)
    else if (slug === 'binary-search') next = binarySearchSteps(nums, targetNum)
    else {
      window.alert('This algorithm is listed in the project plan. Its interactive visualizer is a next development step.')
      return
    }
    setPlaying(false); setSteps(next); setStepIndex(0)
  }

  function chooseSection(s: Section) {
    setSection(s)
    const first = algorithms.find(a => a.category.toLowerCase() === s.toLowerCase())
    if (first) { setAlgorithm(first.slug); setPlaying(false); setStepIndex(0) }
  }

  function chooseAlgorithm(a: Algorithm) {
    setAlgorithm(a.slug); setPlaying(false); setStepIndex(0)
    if (['bubble-sort', 'linear-search', 'binary-search'].includes(a.slug)) {
      const nums = input.split(/[,\s]+/).filter(Boolean).map(Number)
      if (nums.length && nums.every(Number.isFinite)) {
        const next = a.slug === 'bubble-sort' ? bubbleSortSteps(nums) : a.slug === 'linear-search' ? linearSearchSteps(nums, Number(target)) : binarySearchSteps(nums, Number(target))
        setSteps(next)
      }
    }
  }

  function randomize() {
    const nums = Array.from({ length: 8 }, () => Math.floor(Math.random() * 90) + 10)
    setInput(nums.join(', '))
    setPlaying(false)
    const next = algorithm === 'bubble-sort' ? bubbleSortSteps(nums) : algorithm === 'linear-search' ? linearSearchSteps(nums, Number(target)) : binarySearchSteps(nums, Number(target))
    if (['bubble-sort', 'linear-search', 'binary-search'].includes(algorithm)) { setSteps(next); setStepIndex(0) }
  }

  const Icon = icons[section]
  const supported = ['bubble-sort', 'linear-search', 'binary-search'].includes(algorithm)

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Network size={21}/></div><div><strong>AlgoVista</strong><span>DSA LEARNING LAB</span></div></div>
      <div className="nav-label">WORKSPACE</div>
      {categories.map(s => {
        const I = icons[s]
        return <button key={s} className={`nav-item ${section === s ? 'active' : ''}`} onClick={() => chooseSection(s)}><I size={18}/><span>{s}</span><ChevronRight className="nav-chevron" size={15}/></button>
      })}
      <div className="sidebar-bottom"><div className="api-status"><span className={apiOnline ? 'status-dot online' : 'status-dot'}></span><div><strong>Laravel API</strong><small>{apiOnline ? 'Connected' : 'Not connected'}</small></div></div><div className="side-note">Learn by seeing.<br/>Understand by doing.</div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="breadcrumbs">Workspace <ChevronRight size={14}/> <span>{section}</span></div><div className="top-actions"><span className="live-pill"><span/> Interactive Lab</span><div className="avatar">DS</div></div></header>
      <section className="welcome"><div><div className="eyebrow"><Sparkles size={14}/> VISUAL LEARNING ENVIRONMENT</div><h1>Understand algorithms.<br/><span>One step at a time.</span></h1><p>Explore data structures and algorithms through interactive, step-by-step visualizations.</p></div><div className="welcome-art"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-center"><Activity size={34}/></div><div className="art-chip chip-a">O(n²)</div><div className="art-chip chip-b">0101</div><div className="art-chip chip-c"><GitBranch size={17}/></div></div></section>
      <div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR TOPIC</span><h2>Algorithm workspace</h2></div><div className="topic-count"><BookOpen size={16}/>{algorithms.length} topics</div></div>
      <div className="topic-grid">{categories.map(s => { const I = icons[s]; const count = algorithms.filter(a => a.category.toLowerCase() === s.toLowerCase()).length; return <button key={s} onClick={() => chooseSection(s)} className={`topic-card ${section === s ? 'selected' : ''}`}><span className="topic-icon"><I size={19}/></span><span className="topic-name">{s}</span><span className="topic-meta">{count} topics <ChevronRight size={14}/></span></button> })}</div>
      <div className="workspace-grid">
        <section className="visual-panel">
          <div className="panel-header"><div><div className="panel-kicker"><Icon size={15}/>{section.toUpperCase()} LAB</div><h2>{current.name}</h2></div><span className="complexity-tag">{current.time_complexity}</span></div>
          <p className="description">{current.description}</p>
          {section === 'Trees' ? <TreeVisualizer /> : section === 'Graphs' ? <GraphVisualizer /> : <>
          <div className="controls-area">
            <label className="field-label" htmlFor="numbers">INPUT DATA <span>Comma-separated numbers</span></label>
            <div className="input-row"><input id="numbers" value={input} onChange={e => setInput(e.target.value)} placeholder="40, 10, 30, 20, 50"/><button className="icon-button" title="Generate random numbers" onClick={randomize}><Shuffle size={17}/></button></div>
            {section === 'Searching' && <div className="target-row"><label htmlFor="target">Target value</label><input id="target" value={target} onChange={e => setTarget(e.target.value)} type="number"/></div>}
            <div className="button-row"><button className="primary-button" onClick={() => buildSteps()}><Play size={16} fill="currentColor"/> Generate steps</button><button className="secondary-button" onClick={() => {setPlaying(false); setStepIndex(0)}}><RotateCcw size={16}/> Reset</button></div>
          </div>
          <div className="visualizer">
            <div className="visualizer-top"><div><span className="visual-dot"></span> LIVE VISUALIZATION</div><span>STEP {stepIndex + 1} / {steps.length}</span></div>
            <div className="bars-area">{values.map((n, i) => <div className="bar-column" key={`${i}-${n}`}><div className={`bar ${step?.active.includes(i) ? 'bar-active' : ''} ${step?.sorted ? 'bar-sorted' : ''}`} style={{ height: `${Math.max(9, n / max * 155)}px` }}><span>{n}</span></div><small>{i}</small></div>)}</div>
            <div className="step-message"><span className="message-icon"><TerminalSquare size={17}/></span><div><strong>Current operation</strong><p>{step?.message}</p></div></div>
            <div className="playback"><button className="play-control" onClick={() => setStepIndex(i => Math.max(0, i - 1))} disabled={stepIndex === 0} title="Previous step"><ChevronLeft size={19}/></button><button className="play-main" onClick={() => { if (stepIndex >= steps.length - 1) setStepIndex(0); setPlaying(p => !p) }} disabled={!supported}>{playing ? <Pause size={17}/> : <Play size={17} fill="currentColor"/>}{playing ? 'Pause' : 'Play'}</button><button className="play-control" onClick={() => {setPlaying(false); setStepIndex(i => Math.min(steps.length - 1, i + 1))}} disabled={stepIndex >= steps.length - 1} title="Next step"><ChevronRight size={19}/></button><div className="speed-control"><Gauge size={16}/><label htmlFor="speed">Speed</label><input id="speed" type="range" min="150" max="1300" step="50" value={1450-speed} onChange={e => setSpeed(1450-Number(e.target.value))}/></div></div>
          </div>
          </>}
        </section>
        <aside className="right-column">
          <section className="info-card"><div className="card-title"><span className="small-icon purple"><Activity size={17}/></span><h3>Complexity analysis</h3></div><div className="metric"><span>Time complexity</span><strong>{current.time_complexity}</strong></div><div className="metric"><span>Space complexity</span><strong>{current.space_complexity}</strong></div><div className="complexity-note"><CircleHelp size={15}/><span>Complexity describes how an algorithm's resource needs grow with input size.</span></div></section>
          <section className="info-card"><div className="card-title"><span className="small-icon green"><BookOpen size={17}/></span><h3>In this lesson</h3></div><div className="lesson-list"><div><CheckCircle2 size={16}/><span>Understand the core idea</span></div><div><CheckCircle2 size={16}/><span>Observe each operation</span></div><div><CheckCircle2 size={16}/><span>Control the execution</span></div><div><CheckCircle2 size={16}/><span>Review time and space cost</span></div></div></section>
          <section className="tip-card"><div className="tip-head"><Sparkles size={17}/><strong>Learning tip</strong></div><p>Pause after each step and predict what the algorithm will do next. That's how you build intuition.</p></section>
          <section className="algorithm-list"><div className="card-title"><h3>{section} algorithms</h3><span>{filtered.length}</span></div>{filtered.map(a => <button key={a.slug} className={`algorithm-option ${algorithm === a.slug ? 'chosen' : ''}`} onClick={() => chooseAlgorithm(a)}><span className="algorithm-bullet"></span><span>{a.name}</span>{algorithm === a.slug && <CheckCircle2 size={16}/>}</button>)}</section>
        </aside>
      </div>
      <footer><span>ALGOVISTA <b>•</b> INTERACTIVE DSA VISUALIZER</span><span>Built with React & Laravel</span></footer>
    </main>
  </div>
}
