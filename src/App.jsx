import React, { useEffect, useRef, useState } from 'react'
import {
  Sparkles, Volume2, VolumeX, RefreshCw, Share2, Crown, Heart,
  Wallet, GraduationCap, BriefcaseBusiness, Hash, MoonStar, WandSparkles,
  Stars, Zap, ShieldCheck, ArrowRight, Orbit, AudioLines
} from 'lucide-react'

const special = {
  jiten: {
    title: 'JITEN SPECIAL PREDICTION',
    emoji: '🤣',
    text: 'अरे जितेन! तुम्हारा भविष्य बड़ा निराला है। तुम जहाँ जाते हो, वहाँ कॉमेडी अपने आप शुरू हो जाती है। भाई, तुम तो चलते-फिरते एंटरटेनमेंट पैकेज हो!',
    tag: 'कॉमेडी का बादशाह'
  },
  pankaj: {
    title: 'PANKAJ SPECIAL PREDICTION',
    emoji: '💘',
    text: 'अरे पंकज! भविष्यवाणी कहती है कि जनकपुर वाली के ख्यालों में तुम इतने खोए रहोगे कि रास्ते में चाय भी ठंडी हो जाएगी! इश्क़ का मौसम हमेशा चालू है भाई!',
    tag: 'जनकपुर कनेक्शन'
  },
  priyesh: {
    title: 'PRIYESH SPECIAL PREDICTION',
    emoji: '😍',
    text: 'ओहो प्रियेश! ये तो काजल का आशिक निकला! तुम्हारी हर दूसरी बात में काजल और हर तीसरी बात में भी काजल ही आने वाली है। भाई, दिल संभालो!',
    tag: 'काजल का आशिक'
  },
  saraswati: {
    title: 'SARASWATI SPECIAL PREDICTION',
    emoji: '💄',
    text: 'अरे सरस्वती! ये तो मेकअप की दुकान हैं! लिपस्टिक को लिप बाम बोलती हैं और इनके बैग में पूरा ब्यूटी पार्लर घूमता है!',
    tag: 'मेकअप क्वीन'
  },
  indrajit: {
    title: 'INDRAJIT SPECIAL PREDICTION',
    emoji: '😉',
    text: 'अरे इंद्रजीत! तुम्हारा ध्यान पढ़ाई से ज़्यादा लड़कियों के ख्यालों में भटकता दिख रहा है। भविष्य में दिल के चक्कर इतने होंगे कि कैलेंडर में भी डेट्स कम पड़ जाएँगी!',
    tag: 'दिल का मुसाफिर'
  },
  prashant: {
    title: 'PRASHANT — THE KING',
    emoji: '👑',
    text: 'अरे वाह! ये तो राजा है, राजा! दुनिया का राजा! इसके आगे तो किस्मत भी सलाम करती है। जहाँ कदम रखेगा, वहाँ अपना राज चलाएगा!',
    tag: 'दुनिया का राजा'
  }
}

const generalPredictions = [
  'तुम्हारी किस्मत चमकने वाली है… बस पहले अलार्म बंद करके उठना सीख लो! 😴',
  'जल्द ही कोई बड़ा मौका मिलेगा। हो सकता है वो घर से धनिया लाने का मिशन हो! 🌿',
  'सितारे कह रहे हैं आज आराम करो। सितारों को भी पता है तुम वैसे भी यही करने वाले हो! 😂',
  'तुम्हारी लाइफ में ट्विस्ट आने वाला है—और इस बार रिमोट सोफे के नीचे नहीं मिलेगा!',
  'अगले कुछ दिनों में पैसा आएगा… और उसी दिन कोई उधार भी माँग लेगा। 💸',
  'तुम्हारी मेहनत रंग लाएगी। बस मेहनत शुरू करने की तारीख जल्दी तय कर लो!',
  'तुम्हारा फ्यूचर चमकदार है। चश्मा साफ रखना, कहीं पहचानने में दिक्कत न हो! ✨',
  'एक नया दोस्त मिलने वाला है। शायद तुम्हारा तकिया—क्योंकि सबसे ज़्यादा वक्त उसी के साथ बिताते हो!'
]
const categories = [
  { id: 'life', label: 'ज़िंदगी', icon: MoonStar },
  { id: 'love', label: 'लव लाइफ', icon: Heart },
  { id: 'money', label: 'पैसा', icon: Wallet },
  { id: 'career', label: 'करियर', icon: BriefcaseBusiness },
  { id: 'study', label: 'पढ़ाई', icon: GraduationCap },
  { id: 'lucky', label: 'लकी नंबर', icon: Hash }
]
const categoryLines = {
  life: ['आज तुम्हारी किस्मत चमकेगी, लेकिन पहले कमरे की लाइट तो जलाओ! 😂', 'तुम्हारी लाइफ में बड़ा बदलाव आएगा—अब शायद फोन की बैटरी 2% से ज़्यादा टिकेगी!'],
  love: ['प्यार का मैसेज आ सकता है… लेकिन पहले WhatsApp का इंटरनेट चालू रखना! 💗', 'तुम्हारा दिल किसी पर आएगा। नाम अभी सितारों ने सीक्रेट रखा है!'],
  money: ['पैसे आने के योग हैं। खर्च करने वाले ग्रह पहले से तैयार बैठे हैं! 💸', 'तुम अमीर बनोगे—कम से कम सपने में तो पक्का!'],
  career: ['करियर में तरक्की होगी। बॉस भी एक दिन तुम्हारी तारीफ करेगा—शायद गलती से! 😎', 'तुम्हारे अंदर टैलेंट कूट-कूटकर भरा है, बस उसे बाहर आने का रास्ता दिखाओ!'],
  study: ['पढ़ाई में मन लगेगा। बस मोबाइल को थोड़ी देर छुट्टी दे दो! 📚', 'एग्जाम में अच्छा करोगे—अगर किताब और तुम एक ही कमरे में रहे तो!'],
  lucky: ['आज तुम्हारा लकी नंबर 7 है। अगर टिकट में न निकले तो सितारों को दोष मत देना! 🍀', 'तुम्हारा लकी नंबर 3 है। आज तीन बार मुस्कुराना फ्री है!']
}

function playTone(kind = 'sparkle') {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    const ctx = new Ctx()
    const notes = kind === 'royal' ? [392, 523, 659, 784] : kind === 'laugh' ? [660, 520, 700] : [440, 660, 880]
    notes.forEach((n, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = kind === 'royal' ? 'triangle' : 'sine'
      osc.frequency.value = n
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.12)
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.12 + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.12 + 0.22)
      osc.connect(gain); gain.connect(ctx.destination)
      osc.start(ctx.currentTime + i * 0.12); osc.stop(ctx.currentTime + i * 0.12 + 0.24)
    })
    setTimeout(() => ctx.close(), 1800)
  } catch {}
}
function speak(text) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'hi-IN'; u.rate = 0.92; u.pitch = 1.12
  window.speechSynthesis.speak(u)
}

function Intro({ onEnter }) {
  useEffect(() => {
    const t = setTimeout(onEnter, 3900)
    return () => clearTimeout(t)
  }, [onEnter])
  return <div className="intro">
    <div className="intro-grid" />
    <div className="intro-orbit orbit-one" /><div className="intro-orbit orbit-two" />
    <div className="intro-stars">{Array.from({length: 34}, (_,i)=><i key={i} style={{'--i':i}} />)}</div>
    <div className="intro-content">
      <div className="intro-kicker"><span className="live-dot" /> AI FUTURE EXPERIENCE</div>
      <div className="crystal-wrap">
        <div className="crystal-halo" />
        <div className="crystal"><div className="crystal-shine" /><div className="crystal-core">✦</div></div>
        <div className="crystal-ring ring-a" /><div className="crystal-ring ring-b" />
        <div className="float-spark spark-a">✧</div><div className="float-spark spark-b">✦</div>
      </div>
      <div className="intro-title">FUTURE<span>METER</span><b>AI</b></div>
      <p className="intro-sub">तुम्हारा भविष्य… थोड़ा हटके! 🔮</p>
      <div className="loading-track"><span /></div>
      <div className="intro-foot">BUILT BY PRASHANT <span>✦</span> ENTERING THE FUTURE</div>
      <button className="skip-intro" onClick={onEnter}>अभी शुरू करें <ArrowRight size={15}/></button>
    </div>
  </div>
}

export default function App() {
  const [intro, setIntro] = useState(true)
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [category, setCategory] = useState('life')
  const [result, setResult] = useState(null)
  const [sound, setSound] = useState(true)
  const [busy, setBusy] = useState(false)
  const inputRef = useRef(null)
  const key = name.trim().toLocaleLowerCase('hi')
  const getPrediction = () => {
    if (!name.trim()) { inputRef.current?.focus(); return }
    setBusy(true); setResult(null)
    if (sound) playTone('sparkle')
    setTimeout(() => {
      const match = special[key]
      const list = categoryLines[category] || generalPredictions
      const text = match ? match.text : list[Math.floor(Math.random() * list.length)]
      const title = match ? match.title : `${name.trim().toUpperCase()} की भविष्यवाणी`
      const tag = match ? match.tag : 'सितारों की मज़ेदार सलाह'
      setResult({ text, title, tag, emoji: match?.emoji || '✨', isKing: key === 'prashant' })
      setBusy(false)
      if (sound) setTimeout(() => playTone(key === 'prashant' ? 'royal' : 'laugh'), 250)
    }, 1450)
  }
  const readResult = () => result && speak(`${result.title}. ${result.text}`)
  const shareResult = async () => {
    if (!result) return
    const message = `🔮 FUTUREMETER AI\n${result.title}\n${result.text}\n\nसिर्फ मनोरंजन के लिए · Built by Prashant`
    if (navigator.share) { try { await navigator.share({ title: 'FutureMeter AI', text: message }) } catch {} }
    else { await navigator.clipboard?.writeText(message); alert('Prediction कॉपी हो गई!') }
  }
  if (intro) return <Intro onEnter={() => setIntro(false)} />
  return <main className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <div className="brand-mark"><Orbit size={21}/></div>
      <div className="brand-copy"><strong>FUTUREMETER <em>AI</em></strong><small>BUILT BY PRASHANT</small></div>
      <div className="top-actions"><span className="online"><i/> LIVE</span><button className="icon-btn" aria-label="आवाज़ चालू या बंद" onClick={() => setSound(!sound)}>{sound ? <Volume2/> : <VolumeX/>}</button></div>
    </header>

    <section className="hero">
      <div className="hero-badge"><Sparkles size={13}/> मज़ा भी, भविष्यवाणी भी</div>
      <div className="mini-crystal"><div className="mini-globe">✦</div><span className="mini-orbit" /></div>
      <h1>भविष्य जानो,<br/><span>हँसते-हँसते!</span></h1>
      <p>नाम डालो और देखो सितारे तुम्हारे बारे में<br className="desktop-only"/> क्या मज़ेदार राज़ बताते हैं।</p>
    </section>

    <section className="predict-card">
      <div className="card-head"><div><span className="eyebrow">YOUR DESTINY, YOUR FUN</span><h2>अपनी भविष्यवाणी पाओ</h2></div><div className="card-spark"><Stars size={22}/></div></div>
      <label className="field-label" htmlFor="person-name">तुम्हारा नाम</label>
      <div className="name-field"><span>✦</span><input ref={inputRef} id="person-name" value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&getPrediction()} placeholder="यहाँ अपना नाम लिखो..." maxLength={32}/><WandSparkles size={18}/></div>
      <label className="field-label" htmlFor="dob">जन्म तारीख <small>(वैकल्पिक)</small></label>
      <input className="date-field" id="dob" type="date" value={dob} onChange={e=>setDob(e.target.value)}/>
      <div className="field-label category-label">किस बारे में जानना है?</div>
      <div className="category-grid">
        {categories.map(({id,label,icon:Icon})=><button key={id} className={`category ${category===id?'selected':''}`} onClick={()=>setCategory(id)}><Icon size={17}/><span>{label}</span></button>)}
      </div>
      <button className="predict-btn" disabled={busy} onClick={getPrediction}>
        {busy ? <><span className="spinner"/> सितारे सोच रहे हैं...</> : <><Sparkles size={19}/> मेरा भविष्य बताओ <ArrowRight size={18}/></>}
      </button>
      <div className="secure-note"><ShieldCheck size={13}/> कोई असली भविष्यवाणी नहीं — सिर्फ हँसी-मज़ाक</div>
    </section>

    {busy && <div className="thinking"><div className="thinking-orb">✦</div><span>ब्रह्मांड से कनेक्शन जोड़ा जा रहा है...</span><div className="thinking-dots"><i/><i/><i/></div></div>}
    {result && !busy && <section className={`result-card ${result.isKing?'king':''}`}>
      <div className="result-top"><span className="result-label"><Sparkles size={13}/> SPECIAL PREDICTION</span><span className="result-emoji">{result.emoji}</span></div>
      <div className="result-title">{result.title}</div>
      <div className="result-tag">{result.tag}</div>
      <p>{result.text}</p>
      <div className="result-actions">
        <button onClick={readResult}><Volume2 size={16}/> सुनो</button>
        <button onClick={shareResult}><Share2 size={16}/> शेयर</button>
        <button onClick={()=>{setResult(null);setName('');inputRef.current?.focus()}}><RefreshCw size={16}/> फिर से</button>
      </div>
      <div className="result-disclaimer">यह भविष्यवाणी काल्पनिक है और सिर्फ मनोरंजन के लिए है।</div>
    </section>}

    <section className="quick-note"><div className="note-icon"><Zap size={18}/></div><div><strong>एक नाम, हर बार नया मज़ा!</strong><p>कुछ खास नामों के लिए खास सरप्राइज़ रखे गए हैं।</p></div></section>
    <footer><div className="footer-brand">FUTUREMETER <b>AI</b></div><span>Made with ✦ by Prashant</span><small>मनोरंजन के लिए · भविष्य की गारंटी नहीं</small></footer>
  </main>
}