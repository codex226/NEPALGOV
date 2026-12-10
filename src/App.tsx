import { useEffect, useRef, useState } from 'react'
import {
  Accessibility, ArrowRight, Building2, Check, ChevronRight,
  CircleUserRound, FileText, Landmark, Languages, LayoutGrid,
  Mail, MapPin, Menu, Minus, Phone, Plus, Scale, Search, X,
} from 'lucide-react'
import './App.css'

type SearchItem = { title: string; nepali: string; category: string; target: string }
type Notice = { date: string; title: string; tag: string; source: string }

const searchItems: SearchItem[] = [
  { title: 'Ministry of Federal Affairs and General Administration', nepali: 'सङ्घीय मामिला तथा सामान्य प्रशासन मन्त्रालय', category: 'Ministry', target: 'ministries' },
  { title: 'Ministry of Health and Population', nepali: 'स्वास्थ्य तथा जनसंख्या मन्त्रालय', category: 'Ministry', target: 'ministries' },
  { title: 'Ministry of Education, Science and Technology', nepali: 'शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय', category: 'Ministry', target: 'ministries' },
  { title: 'Ministry of Foreign Affairs', nepali: 'परराष्ट्र मन्त्रालय', category: 'Ministry', target: 'ministries' },
  { title: 'Office of the Prime Minister and Council of Ministers', nepali: 'प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय', category: 'Ministry', target: 'government' },
  { title: 'Government Departments', nepali: 'सरकारी विभागहरू', category: 'Department', target: 'departments' },
  { title: 'National Identity Card', nepali: 'राष्ट्रिय परिचयपत्र', category: 'Public Service', target: 'public-services' },
  { title: 'Passport', nepali: 'राहदानी', category: 'Public Service', target: 'public-services' },
  { title: 'Citizenship Certificate', nepali: 'नागरिकता प्रमाणपत्र', category: 'Public Service', target: 'public-services' },
  { title: 'Taxation', nepali: 'कर सेवा', category: 'Public Service', target: 'public-services' },
  { title: 'Driving Licence', nepali: 'सवारी चालक अनुमति', category: 'Public Service', target: 'public-services' },
  { title: 'Business Registration', nepali: 'व्यवसाय दर्ता', category: 'Public Service', target: 'public-services' },
  { title: 'Bagmati Province', nepali: 'बागमती प्रदेश', category: 'Province', target: 'provinces' },
  { title: 'Local Governments', nepali: 'स्थानीय सरकारहरू', category: 'Local Government', target: 'local-governments' },
  { title: 'Laws and Policies', nepali: 'ऐन तथा नीतिहरू', category: 'Laws & Policies', target: 'laws-policies' },
  { title: 'Public Procurement Notice', nepali: 'सार्वजनिक खरिद सूचना', category: 'Notice', target: 'notices' },
  { title: 'Public Service Opportunities', nepali: 'लोक सेवा अवसरहरू', category: 'Opportunity', target: 'opportunities' },
]

const ministries = [
  ['Office of the Prime Minister and Council of Ministers', 'प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय', 'PMO'],
  ['Ministry of Education, Science and Technology', 'शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय', 'Education'],
  ['Ministry of Health and Population', 'स्वास्थ्य तथा जनसंख्या मन्त्रालय', 'Health'],
  ['Ministry of Foreign Affairs', 'परराष्ट्र मन्त्रालय', 'Foreign Affairs'],
]

const quickItems = [
  { icon: Building2, title: 'Government Ministries', sub: 'Federal ministries', accent: 'blue', target: 'ministries' },
  { icon: LayoutGrid, title: 'Public Services', sub: 'Services for citizens', accent: 'orange', target: 'public-services' },
  { icon: Landmark, title: "Prime Minister's Office", sub: 'Executive leadership', accent: 'red', target: 'government' },
  { icon: FileText, title: 'Government Departments', sub: 'Departments & agencies', accent: 'green', target: 'departments' },
  { icon: MapPin, title: 'Provincial Governments', sub: 'Explore 7 provinces', accent: 'purple', target: 'provinces' },
  { icon: CircleUserRound, title: 'Local Governments', sub: '753 local bodies', accent: 'teal', target: 'local-governments' },
  { icon: Scale, title: 'Laws & Policies', sub: 'Acts, rules & policies', accent: 'navy', target: 'laws-policies' },
  { icon: Mail, title: 'Notices & Opportunities', sub: 'Updates and vacancies', accent: 'gold', target: 'opportunities' },
]

const notices: Notice[] = [
  { date: '२०८२ असार २४', title: 'सार्वजनिक सूचना: सञ्चार तथा सूचना प्रविधि मन्त्रालय', tag: 'सार्वजनिक सूचना', source: 'सूचना तथा सञ्चार मन्त्रालय' },
  { date: '२०८२ असार २३', title: 'शैक्षिक संस्थाका लागि नयाँ निर्देशन प्रकाशित', tag: 'निर्देशन', source: 'शिक्षा मन्त्रालय' },
  { date: '२०८२ असार २२', title: 'प्रदेश सरकारका सेवाहरूमा सरलीकरण सम्बन्धी सूचना', tag: 'नोटिस', source: 'सङ्घीय मामिला मन्त्रालय' },
]

const navigation = [
  ['Home', 'home'],
  ['Government', 'government'],
  ['Ministries', 'ministries'],
  ['Departments', 'departments'],
  ['Public Services', 'public-services'],
  ['Provinces', 'provinces'],
  ['Local Governments', 'local-governments'],
  ['Laws & Policies', 'laws-policies'],
  ['Notices', 'notices'],
  ['Opportunities', 'opportunities'],
  ['About', 'about'],
]

const translations = {
  EN: {
    nav: ['Home', 'Government', 'Ministries', 'Departments', 'Public Services', 'Provinces', 'Local Governments', 'Laws & Policies', 'Notices', 'Opportunities', 'About'],
    accessibility: 'Accessibility settings',
    language: 'नेपाली',
    searchPlaceholder: 'Search government services, ministries...',
    heroTitle: 'Everything About Nepal,',
    heroTitleEmphasis: 'One Digital Destination.',
    heroDescription: "Discover Nepal's government institutions, public services, national information and essential resources through one unified digital gateway.",
    search: 'Search',
    quickTitle: 'How can we help you?',
  },
  NE: {
    nav: ['गृहपृष्ठ', 'सरकार', 'मन्त्रालयहरू', 'विभागहरू', 'सार्वजनिक सेवाहरू', 'प्रदेशहरू', 'स्थानीय सरकार', 'ऐन तथा नीतिहरू', 'सूचनाहरू', 'अवसरहरू', 'हाम्रोबारे'],
    accessibility: 'पहुँचयोग्यता सेटिङहरू',
    language: 'English',
    searchPlaceholder: 'सरकारी सेवा, मन्त्रालय खोज्नुहोस्...',
    heroTitle: 'नेपाल सम्बन्धी सबै कुरा,',
    heroTitleEmphasis: 'एकै डिजिटल गन्तव्यमा।',
    heroDescription: 'एकीकृत डिजिटल गेटवेबाट नेपालका सरकारी निकाय, सार्वजनिक सेवा, राष्ट्रिय जानकारी र आवश्यक स्रोतहरू खोज्नुहोस्।',
    search: 'खोज्नुहोस्',
    quickTitle: 'हामी तपाईंलाई कसरी सहयोग गर्न सक्छौँ?',
  },
} as const

function App() {
  const [lang, setLang] = useState<'EN' | 'NE'>('EN')
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [fontScale, setFontScale] = useState(100)
  const [category, setCategory] = useState('All')
  const [accessibilityOpen, setAccessibilityOpen] = useState(false)
  const [highContrast, setHighContrast] = useState(false)
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null)
  const [noticeArchiveOpen, setNoticeArchiveOpen] = useState(false)
  const searchTrigger = useRef<HTMLElement | null>(null)
  const searchInput = useRef<HTMLInputElement | null>(null)
  const noticeTrigger = useRef<HTMLElement | null>(null)
  const dialogCloseButton = useRef<HTMLButtonElement | null>(null)
  const copy = translations[lang]
  const dialogType = searchOpen ? 'search' : selectedNotice ? 'notice' : noticeArchiveOpen ? 'archive' : null

  useEffect(() => {
    document.documentElement.style.zoom = `${fontScale}%`
  }, [fontScale])

  useEffect(() => {
    document.documentElement.lang = lang === 'EN' ? 'en' : 'ne'
  }, [lang])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    if (!dialogType) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (dialogType === 'search') searchInput.current?.focus()
    else dialogCloseButton.current?.focus()
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setSelectedNotice(null)
        setNoticeArchiveOpen(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = previousOverflow
      if (dialogType === 'search') searchTrigger.current?.focus()
      else noticeTrigger.current?.focus()
    }
  }, [dialogType])

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    document.documentElement.classList.add('reveal-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 })

    revealElements.forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])

  const openSearch = (preserveCategory = false) => {
    searchTrigger.current = document.activeElement as HTMLElement
    if (!preserveCategory) setCategory('All')
    setSearchOpen(true)
  }

  const closeSearch = () => setSearchOpen(false)

  const matchingResults = searchItems
    .filter((item) => !query.trim() || `${item.title} ${item.nepali} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((item) => category === 'All' || item.category === category)
  const results = !query.trim() && category === 'All' ? matchingResults.slice(0, 6) : matchingResults

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault()
    openSearch()
  }

  const openNotice = (notice: Notice, trigger: HTMLElement) => {
    noticeTrigger.current = trigger
    setSelectedNotice(notice)
  }

  const downloadNotice = (notice: Notice) => {
    const content = `${notice.title}\n${notice.source}\n${notice.date}\n\n${notice.tag}\n\nSample notice content from NepalGov.org. Please verify information with the issuing institution.`
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'nepalgov-sample-notice.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), a[href]',
    )
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const openFilteredSearch = (filter: string) => {
    setCategory(filter)
    setQuery('')
    openSearch(true)
  }

  const openNoticeArchive = (trigger: HTMLElement) => {
    noticeTrigger.current = trigger
    setNoticeArchiveOpen(true)
  }

  return (
    <div className={`app${highContrast ? ' high-contrast' : ''}`}>
      <header id="top">
        <div className="utility-bar">
          <div className="container utility-inner">
            <span>नेपाल सरकारको स्वतन्त्र नागरिक जानकारी गेटवे</span>
            <div className="utility-actions">
              <button aria-label={copy.accessibility} aria-expanded={accessibilityOpen} onClick={() => setAccessibilityOpen(!accessibilityOpen)}><Accessibility size={15} /> {lang === 'EN' ? 'Accessibility' : 'पहुँचयोग्यता'}</button>
              <button onClick={() => setLang(lang === 'EN' ? 'NE' : 'EN')} aria-label={`Switch language to ${copy.language}`}><Languages size={15} /> {copy.language}</button>
            </div>
          </div>
        </div>

        {accessibilityOpen && (
          <div className="accessibility-panel" id="accessibility-panel">
            <div className="container accessibility-inner" role="group" aria-label={copy.accessibility}>
              <strong>{lang === 'EN' ? 'Display preferences' : 'प्रदर्शन प्राथमिकताहरू'}</strong>
              <div className="text-controls" aria-label="Text size controls">
                <button onClick={() => setFontScale(Math.max(90, fontScale - 10))} aria-label="Decrease text size" disabled={fontScale <= 90}><Minus size={14} /></button>
                <span aria-live="polite">{fontScale}%</span>
                <button onClick={() => setFontScale(Math.min(120, fontScale + 10))} aria-label="Increase text size" disabled={fontScale >= 120}><Plus size={14} /></button>
              </div>
              <button className="contrast-toggle" aria-pressed={highContrast} onClick={() => setHighContrast(!highContrast)}>
                {highContrast ? <Check size={15} /> : <Accessibility size={15} />}
                {lang === 'EN' ? 'High contrast' : 'उच्च कन्ट्रास्ट'}
              </button>
              <button className="accessibility-close" onClick={() => setAccessibilityOpen(false)} aria-label={lang === 'EN' ? 'Close accessibility settings' : 'पहुँचयोग्यता सेटिङहरू बन्द गर्नुहोस्'}><X size={17} /></button>
            </div>
          </div>
        )}

        <div className="brand-row">
          <div className="container brand-inner">
            <a className="brand" href="#home">
              <div className="crest" aria-hidden="true"><div className="crest-ring">नेपाल</div></div>
              <div><strong>NepalGov<span>.org</span></strong><small>{lang === 'EN' ? 'Independent information gateway' : 'स्वतन्त्र जानकारी गेटवे'}</small></div>
            </a>
            <form className="header-search" onSubmit={submitSearch}>
              <label className="sr-only" htmlFor="site-search">Search NepalGov.org</label>
              <input id="site-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={copy.searchPlaceholder} />
              <button type="submit" aria-label="Search"><Search size={19} /></button>
            </form>
            <div className="text-controls header-text-controls" aria-label="Text size controls">
              <button onClick={() => setFontScale(Math.max(90, fontScale - 10))} aria-label="Decrease text size"><Minus size={14} /></button>
              <span>{fontScale}%</span>
              <button onClick={() => setFontScale(Math.min(120, fontScale + 10))} aria-label="Increase text size"><Plus size={14} /></button>
            </div>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label="Toggle navigation">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <nav id="main-navigation" className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          <div className="container nav-inner">
            {navigation.map(([, target], index) => (
              <a href={`#${target}`} className={index === 0 ? 'active' : ''} key={target} onClick={() => setMenuOpen(false)}>
                {copy.nav[index]}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <div className="notice-strip">
        <div className="container notice-inner">
          <strong>सूचना</strong><span className="notice-dot"></span>
          <a href="#notices">{lang === 'EN' ? 'New public services and government updates are now available' : 'नयाँ सार्वजनिक सेवा र सरकारी जानकारी उपलब्ध छन्'}</a>
          <span className="notice-date">२०८२ असार २४</span>
        </div>
      </div>

      <main>
        <section className="hero" id="home" data-reveal>
          <div className="container hero-inner">
            <div className="hero-content">
              <span className="eyebrow">नेपालको डिजिटल जानकारी गेटवे</span>
              <h1>{copy.heroTitle}<br /><em>{copy.heroTitleEmphasis}</em></h1>
              <p>{copy.heroDescription}</p>
              <form className="hero-search" onSubmit={submitSearch}>
                <Search size={21} /><label className="sr-only" htmlFor="hero-search">Search services</label>
                <input id="hero-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang === 'EN' ? 'What are you looking for?' : 'तपाईं के खोज्दै हुनुहुन्छ?'} />
                <button type="submit">{copy.search}</button>
              </form>
              <div className="popular">
                <span>Popular:</span>
                {['Passport', 'Citizenship', 'Tax', 'National ID'].map((term) => (
                  <button key={term} onClick={() => { setQuery(term); openSearch() }}>{term}</button>
                ))}
              </div>
            </div>
            <div className="hero-emblem" aria-label="NepalGov information gateway emblem">
              <div className="mountains"><span></span><span></span><span></span></div>
              <div className="sun">☀</div><strong>NEPAL</strong><small>INFORMATION GATEWAY</small>
            </div>
          </div>
        </section>

        <section className="quick-section" data-reveal>
          <div className="container">
            <div className="section-heading">
              <div><span className="kicker">QUICK ACCESS</span><h2>{copy.quickTitle}</h2></div>
              <a href="#directory">View all categories <ArrowRight size={16} /></a>
            </div>
            <div className="quick-grid">
              {quickItems.map(({ icon: Icon, title, sub, accent, target }) => (
                <a className="quick-card" href={`#${target}`} key={title} data-reveal>
                  <div className={`quick-icon ${accent}`}><Icon size={25} /></div>
                  <div><h3>{title}</h3><p>{sub}</p></div><ChevronRight className="card-arrow" size={18} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="featured-section" data-reveal>
          <div className="container featured-grid">
            <article className="feature-main">
              <div className="feature-art"><div className="flag-bars"></div><span>नेपाल</span></div>
              <div className="feature-copy">
                <span className="tag">FEATURED</span><h2>Digital Nepal Framework 2026</h2>
                <p>Explore Nepal's vision for inclusive digital transformation, public service delivery and technology-enabled governance.</p>
                <a href="#about">Read the overview <ArrowRight size={15} /></a>
              </div>
            </article>
            <div className="feature-list">
              <h3>Latest Updates</h3>
              {[
                ['National Information', 'Overview of Nepal’s government and institutions'],
                ['Public Announcements', 'Recent notices from public institutions'],
                ['Government Initiatives', 'National programmes and development priorities'],
              ].map(([title, text], i) => (
                <a href={['#government', '#notices', '#opportunities'][i]} className="update-row" key={title}>
                  <span className="update-number">0{i + 1}</span><div><h4>{title}</h4><p>{text}</p></div><ChevronRight size={18} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="ministries-section" id="government" data-reveal>
          <div className="container">
            <div className="section-heading">
              <div><span className="kicker">GOVERNMENT DIRECTORY</span><h2>Federal Ministries</h2></div>
              <a href="#ministries">View all ministries <ArrowRight size={16} /></a>
            </div>
            <div className="ministry-grid" id="ministries">
              {ministries.map(([title, nepali, short], i) => (
                <article className="ministry-card" key={title} id={i === 0 ? 'pmo' : undefined} data-reveal>
                  <div className="ministry-monogram">{short === 'PMO' ? 'PM' : short.slice(0, 2).toUpperCase()}</div>
                  <div><span>MINISTRY 0{i + 1}</span><h3>{nepali}</h3><p>{title}</p></div>
                  <button className="ministry-open" onClick={() => { setQuery(title); openSearch() }} aria-label={`Search for ${title}`}><ChevronRight size={19} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section" id="public-services" data-reveal>
          <div className="container">
            <div className="section-heading">
              <div><span className="kicker">CITIZEN SERVICES</span><h2>Popular Public Services</h2></div>
              <button className="text-link" onClick={() => openFilteredSearch('Public Service')}>Explore all services <ArrowRight size={16} /></button>
            </div>
            <div className="service-grid">
              {[
                ['Citizenship Certificate', 'नागरिकता प्रमाणपत्र', 'Identity'],
                ['Passport', 'राहदानी', 'Travel'],
                ['National Identity Card', 'राष्ट्रिय परिचयपत्र', 'Identity'],
                ['Taxation', 'कर सेवा', 'Finance'],
                ['Driving Licence', 'सवारी चालक अनुमति', 'Transport'],
                ['Business Registration', 'व्यवसाय दर्ता', 'Business'],
              ].map(([title, nepali, categoryName]) => (
                <button className="service-card" key={title} data-reveal onClick={() => { setQuery(title); openSearch() }}>
                  <span>{categoryName}</span><strong>{nepali}</strong><p>{title}</p><ChevronRight size={16} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="notices-section" id="notices" data-reveal>
          <div className="container">
            <div className="section-heading">
              <div><span className="kicker">OFFICIAL INFORMATION</span><h2>Latest Notices</h2></div>
              <button className="text-link" onClick={(event) => openNoticeArchive(event.currentTarget)}>View all notices <ArrowRight size={16} /></button>
            </div>
            <div className="notice-grid">
              {notices.map((notice, i) => (
                <article className="notice-card" key={notice.title} data-reveal>
                  <div className="notice-meta"><span>{notice.tag}</span><time>{notice.date}</time></div>
                  <h3>{notice.title}</h3><p>{notice.source}</p>
                  <button className="notice-read" onClick={(event) => openNotice(notice, event.currentTarget)}>Read notice <ArrowRight size={14} /></button>
                  {i === 0 && <button className="download" aria-label="Download notice" onClick={() => downloadNotice(notice)}><FileText size={17} /></button>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="directory-section" id="directory" data-reveal>
          <div className="container">
            <div className="section-heading">
              <div><span className="kicker">EXPLORE NEPALGOV</span><h2>More government information</h2></div>
            </div>
            <div className="directory-grid">
              <article className="directory-card" id="departments" data-reveal>
                <span className="directory-index">01</span><h3>Departments & agencies</h3>
                <p>Browse federal departments and public institutions. Directory entries are sample information.</p>
                <button onClick={() => openFilteredSearch('Department')}>Browse departments <ArrowRight size={15} /></button>
              </article>
              <article className="directory-card" id="provinces" data-reveal>
                <span className="directory-index">02</span><h3>Provincial governments</h3>
                <p>Explore Nepal's seven provinces and their public information portals.</p>
                <button onClick={() => openFilteredSearch('Province')}>Browse provinces <ArrowRight size={15} /></button>
              </article>
              <article className="directory-card" id="local-governments" data-reveal>
                <span className="directory-index">03</span><h3>Local governments</h3>
                <p>Find information about municipalities and rural municipalities across Nepal.</p>
                <button onClick={() => openFilteredSearch('Local Government')}>Browse local governments <ArrowRight size={15} /></button>
              </article>
              <article className="directory-card" id="laws-policies" data-reveal>
                <span className="directory-index">04</span><h3>Laws & policies</h3>
                <p>Find sample references to acts, rules, policies and public procurement notices.</p>
                <button onClick={() => openFilteredSearch('Laws & Policies')}>Browse laws & policies <ArrowRight size={15} /></button>
              </article>
              <article className="directory-card" id="opportunities" data-reveal>
                <span className="directory-index">05</span><h3>Opportunities</h3>
                <p>See sample public service opportunities and announcements from institutions.</p>
                <button onClick={() => openFilteredSearch('Opportunity')}>Browse opportunities <ArrowRight size={15} /></button>
              </article>
              <article className="directory-card about-card" id="about" data-reveal>
                <span className="directory-index">06</span><h3>About this gateway</h3>
                <p>NepalGov.org is an independent information gateway, not an official Government of Nepal website. Sample information should be verified with the relevant institution.</p>
                <a href="mailto:info@nepalgov.org">Contact the gateway <ArrowRight size={15} /></a>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo"><div className="crest small"><div className="crest-ring">नेपाल</div></div><strong>NepalGov<span>.org</span></strong></div>
            <p>An independent information gateway for Nepal's government institutions and public services.</p>
          </div>
          <div><h3>Government</h3><a href="#ministries">Federal Ministries</a><a href="#provinces">Provincial Governments</a><a href="#local-governments">Local Governments</a></div>
          <div><h3>Public Information</h3><a href="#public-services">Public Services</a><a href="#laws-policies">Laws & Policies</a><a href="#notices">Notices</a></div>
          <div><h3>Contact</h3><p><Phone size={14} /> +977-1-0000000</p><a href="mailto:info@nepalgov.org"><Mail size={14} /> info@nepalgov.org</a><p><MapPin size={14} /> Kathmandu, Nepal</p></div>
        </div>
        <div className="container footer-bottom"><span>© २०८२ NepalGov.org</span><div><a href="#about">About this gateway</a><a href="#notices">Notices</a><button onClick={() => setAccessibilityOpen(true)}>Accessibility</button></div></div>
      </footer>

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-labelledby="search-title" onMouseDown={(e) => { if (e.target === e.currentTarget) closeSearch() }} onKeyDown={handleDialogKeyDown}>
          <div className="search-dialog">
            <div className="search-dialog-head"><h2 id="search-title">Search NepalGov</h2><button ref={dialogCloseButton} onClick={closeSearch} aria-label="Close search"><X /></button></div>
            <div className="dialog-search"><Search size={19} /><input ref={searchInput} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." /></div>
            <div className="search-filters" aria-label="Search category filters">
              {['All', 'Ministry', 'Department', 'Public Service', 'Province', 'Local Government', 'Laws & Policies', 'Notice', 'Opportunity'].map((item) => (
                <button type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{item}</button>
              ))}
              <button type="button" className="reset-search" onClick={() => { setQuery(''); setCategory('All') }}>Reset</button>
            </div>
            <div className="result-count">{results.length} result{results.length === 1 ? '' : 's'} {query ? `for "${query}"` : 'featured'}</div>
            <div className="search-results">
              {results.length ? results.map((item) => (
                <a href={`#${item.target}`} key={item.title} onClick={closeSearch}>
                  <span className="result-category">{item.category}</span><strong>{item.title}</strong><small>{item.nepali}</small><ChevronRight size={18} />
                </a>
              )) : <div className="empty-state"><Search size={28} /><strong>No results found</strong><p>Try a broader search or browse public services.</p></div>}
            </div>
          </div>
        </div>
      )}

      {selectedNotice && (
        <div className="search-overlay notice-overlay" role="dialog" aria-modal="true" aria-labelledby="notice-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedNotice(null) }} onKeyDown={handleDialogKeyDown}>
          <div className="notice-dialog">
            <div className="search-dialog-head"><h2 id="notice-title">Notice details</h2><button ref={dialogCloseButton} onClick={() => setSelectedNotice(null)} aria-label="Close notice"><X /></button></div>
            <div className="notice-detail">
              <div className="notice-meta"><span>{selectedNotice.tag}</span><time>{selectedNotice.date}</time></div>
              <h3>{selectedNotice.title}</h3>
              <p>{selectedNotice.source}</p>
              <p>This sample listing is provided for demonstration. Confirm current details with the issuing institution before acting on this information.</p>
              <button className="primary-action" onClick={() => downloadNotice(selectedNotice)}><FileText size={16} /> Download sample notice</button>
            </div>
          </div>
        </div>
      )}

      {noticeArchiveOpen && (
        <div className="search-overlay notice-overlay" role="dialog" aria-modal="true" aria-labelledby="archive-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setNoticeArchiveOpen(false) }} onKeyDown={handleDialogKeyDown}>
          <div className="notice-dialog">
            <div className="search-dialog-head"><h2 id="archive-title">Latest notices</h2><button ref={dialogCloseButton} onClick={() => setNoticeArchiveOpen(false)} aria-label="Close notices"><X /></button></div>
            <div className="archive-list">
              {notices.map((notice) => (
                <button key={notice.title} onClick={() => { setNoticeArchiveOpen(false); openNotice(notice, noticeTrigger.current ?? document.activeElement as HTMLElement) }}>
                  <span>{notice.tag} · {notice.date}</span><strong>{notice.title}</strong><small>{notice.source}</small><ChevronRight size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
