import { useState, type FormEvent } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, AudioLines, BookOpen,
  Bookmark, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  CloudOff, FilePlus2, Headphones, House, Library, ListFilter, Menu,
  MoreHorizontal, Play, Plus, Search, Settings2, Sparkles, Volume2,
  X,
} from 'lucide-react'

type Page = 'home' | 'activities' | 'library' | 'reader' | 'words' | 'cned' | 'parent' | 'settings'
type Profile = { id: string; name: string; role: 'child' | 'parent'; language: string }
type SourceDocument = { id: string; name: string; detail: string; type: string }

const readingText = [
  'Il était une fois un corbeau qui avait volé un morceau de fromage. Il se percha sur la plus haute branche d’un arbre pour le déguster tranquillement.',
  'Un renard, attiré par l’odeur, s’approcha au pied de l’arbre. Il leva les yeux et aperçut le corbeau. « Bonjour, monsieur du Corbeau ! Que vous êtes joli ! Que vous me semblez beau ! »',
  'Le corbeau, tout fier de ces compliments, ouvrit le bec pour répondre. Le fromage tomba. Le renard s’en saisit et s’éloigna en riant.',
]

const navItems: { id: Page; label: string; icon: typeof House }[] = [
  { id: 'home', label: 'Accueil', icon: House },
  { id: 'activities', label: 'Mes activités', icon: BookOpen },
  { id: 'library', label: 'Ma bibliothèque', icon: Library },
  { id: 'words', label: 'Mes mots', icon: Bookmark },
]

function App() {
  const [page, setPage] = useState<Page>('home')
  const [readingTitle, setReadingTitle] = useState('Le Corbeau et le Renard')
  const [selectedWord, setSelectedWord] = useState('percha')
  const [fontSize, setFontSize] = useState(20)
  const [query, setQuery] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [saved, setSaved] = useState(false)
  const [sourceDocuments, setSourceDocuments] = useState<SourceDocument[]>([
    { id: 'recueil', name: 'Recueil de documents — Tome 1', detail: 'Exemple de ressource CE2 · maquette', type: 'PDF' },
    { id: 'module3', name: 'Cahier de bord — Module 3', detail: 'Exemple de cahier · semaines 1 à 4', type: 'PDF' },
  ])
  const [documentAudiences, setDocumentAudiences] = useState<Record<string, string[]>>({ recueil: ['louise', 'child-2'], module3: ['louise', 'child-2'] })
  const [planRecipients, setPlanRecipients] = useState(['louise', 'child-2'])
  const [preparedWeeksByProfile, setPreparedWeeksByProfile] = useState<Record<string, number[]>>({})
  const [selectedWeeks, setSelectedWeeks] = useState([1, 2, 3, 4])
  const [profiles, setProfiles] = useState<Profile[]>([
    { id: 'louise', name: 'Louise', role: 'child', language: 'Français' },
    { id: 'child-2', name: 'Enfant 2', role: 'child', language: 'Français' },
    { id: 'marina', name: 'Marina', role: 'parent', language: 'Français' },
  ])
  const [activeProfileId, setActiveProfileId] = useState('louise')
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  const openReader = (title = 'Le Corbeau et le Renard') => { setReadingTitle(title); setPage('reader'); setMobileMenu(false) }
  const selectPage = (next: Page) => { setPage(next); setMobileMenu(false); setProfileMenuOpen(false) }
  const activeProfile = profiles.find(profile => profile.id === activeProfileId) ?? profiles[0]
  const isParent = activeProfile.role === 'parent'
  const childProfiles = profiles.filter(profile => profile.role === 'child')
  const childHasRequiredDocuments = (profileId: string) => ['recueil', 'module3'].every(documentId => documentAudiences[documentId]?.includes(profileId))
  const activePreparedWeeks = childHasRequiredDocuments(activeProfile.id) ? (preparedWeeksByProfile[activeProfile.id] ?? []) : []
  const profilePackPrepared = activePreparedWeeks.length > 0
  const selectedRecipientsReady = planRecipients.length > 0 && planRecipients.every(id => childHasRequiredDocuments(id) && JSON.stringify(preparedWeeksByProfile[id] ?? []) === JSON.stringify(selectedWeeks))
  const selectedRecipientsHaveDocuments = planRecipients.length > 0 && planRecipients.every(childHasRequiredDocuments)
  const selectedReadyCount = planRecipients.filter(id => childHasRequiredDocuments(id) && JSON.stringify(preparedWeeksByProfile[id] ?? []) === JSON.stringify(selectedWeeks)).length
  const prepareForSelectedChildren = () => {
    const eligible = planRecipients.filter(childHasRequiredDocuments)
    setPreparedWeeksByProfile(current => Object.fromEntries([...Object.entries(current).filter(([id]) => !eligible.includes(id)), ...eligible.map(id => [id, [...selectedWeeks]])]))
  }
  const updateDocumentAudience = (documentId: string, audience: string[]) => {
    setDocumentAudiences(current => ({ ...current, [documentId]: audience }))
    setPreparedWeeksByProfile(current => Object.fromEntries(Object.entries(current).filter(([id]) => audience.includes(id))))
  }
  const addSourceDocument = (file?: File) => {
    if (!file) return
    const id = `document-${Date.now()}`
    const extension = file.name.split('.').pop()?.toUpperCase() || 'DOC'
    setSourceDocuments(current => [...current, { id, name: file.name, detail: 'Nom affiché seulement · fichier non analysé', type: extension }])
    setDocumentAudiences(current => ({ ...current, [id]: [...planRecipients] }))
  }
  const switchProfile = (profile: Profile) => { setActiveProfileId(profile.id); setPage(profile.role === 'parent' ? 'parent' : 'home'); setProfileMenuOpen(false); setMobileMenu(false) }
  const updateProfile = (id: string, changes: Partial<Profile>) => setProfiles(current => current.map(profile => profile.id === id ? { ...profile, ...changes } : profile))

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand" onClick={() => selectPage('home')} role="button" tabIndex={0}>
          <div className="brand-mark"><BookOpen size={21} strokeWidth={2.2} /></div>
          <span>mon<span className="brand-accent">cned</span></span>
          <button className="icon-button mobile-close" aria-label="Fermer le menu" onClick={() => setMobileMenu(false)}><X size={19} /></button>
        </div>

        <div className="profile-picker-wrap">
          <button className="profile-switcher" onClick={() => setProfileMenuOpen(!profileMenuOpen)} aria-expanded={profileMenuOpen} aria-label="Changer de profil ou régler les profils">
            <div className={`avatar ${isParent ? 'avatar-lilac' : 'avatar-blue'}`}>{activeProfile.name.slice(0, 1).toUpperCase()}</div>
            <div className="profile-copy"><strong>{activeProfile.name}</strong><span>{isParent ? `Profil parent · ${activeProfile.language}` : 'Profil enfant'}</span></div>
            <ChevronDown size={16} className={`muted-icon profile-chevron ${profileMenuOpen ? 'rotated' : ''}`} />
          </button>
          {profileMenuOpen && <div className="profile-dropdown"><span className="dropdown-caption">CHANGER DE PROFIL</span>{profiles.map(profile => <button key={profile.id} className={`profile-option ${profile.id === activeProfileId ? 'current' : ''}`} onClick={() => switchProfile(profile)}><span className={`avatar ${profile.role === 'parent' ? 'avatar-lilac' : 'avatar-blue'}`}>{profile.name.slice(0, 1).toUpperCase()}</span><span><strong>{profile.name}</strong><small>{profile.role === 'parent' ? `Parent · ${profile.language}` : 'Enfant'}</small></span>{profile.id === activeProfileId && <Check size={15} />}</button>)}</div>}
        </div>

        {!isParent ? <><div className="nav-caption">ESPACE ENFANT</div>
          <nav className="side-nav" aria-label="Navigation principale">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button key={id} className={`nav-link ${page === id || (id === 'library' && page === 'reader') ? 'active' : ''}`} onClick={() => selectPage(id)}>
                <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
                {id === 'words' && <span className="nav-count">4</span>}
              </button>
            ))}
          </nav>
          </>
          : <><div className="nav-caption">ESPACE PARENT</div><nav className="side-nav" aria-label="Menu parent">
            <button className={`nav-link ${page === 'parent' ? 'active' : ''}`} onClick={() => selectPage('parent')}><Sparkles size={18} /><span>Préparer la navigation</span></button>
            <button className="nav-link" onClick={() => selectPage('parent')}><Library size={18} /><span>Mes documents</span></button>
            <button className={`nav-link ${page === 'cned' ? 'active' : ''}`} onClick={() => selectPage('cned')}><Search size={18} /><span>Retrouver un texte</span></button>
          </nav></>}

        <div className="sidebar-bottom">
          <div className="offline-card"><div className="offline-icon"><CloudOff size={16} /></div><div><strong>Prototype local</strong><span>Fonctions en démonstration</span></div><span className="status-dot" /></div>
          <button className={`nav-link settings-bottom-link ${page === 'settings' ? 'active' : ''}`} onClick={() => selectPage('settings')}><Settings2 size={18} /><span>Réglages</span></button>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-scrim" aria-label="Fermer le menu" onClick={() => setMobileMenu(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button menu-toggle" aria-label="Ouvrir le menu" onClick={() => setMobileMenu(true)}><Menu size={20} /></button>
          <div className="breadcrumbs"><span>{page === 'settings' ? 'Réglages' : page === 'parent' ? 'Préparer la navigation' : page === 'reader' ? 'Ma bibliothèque' : page === 'home' ? 'Accueil' : page === 'words' ? 'Mon apprentissage' : page === 'activities' ? 'Mes activités' : page === 'cned' ? 'Retrouver un texte' : 'Ma bibliothèque'}</span>{page === 'reader' && <><ChevronRight size={14} /><strong>{readingTitle}</strong></>}</div>
          <div className="topbar-right"><div className="online-pill"><span className="status-dot" />{isParent ? 'Préparation · démo' : 'Lecture · démo'}</div><button className="icon-button help-button" aria-label="Aide"><CircleHelp size={19} /></button></div>
        </header>

        <div className="page-content">
          {page === 'home' && <HomePage openReader={openReader} setPage={selectPage} packPrepared={profilePackPrepared} selectedWeeks={activePreparedWeeks} childName={activeProfile.name} />}
          {page === 'activities' && <ChildActivitiesPage packPrepared={profilePackPrepared} selectedWeeks={activePreparedWeeks} openReader={openReader} />}
          {page === 'reader' && <ReaderPage title={readingTitle} selectedWord={selectedWord} setSelectedWord={setSelectedWord} fontSize={fontSize} setFontSize={setFontSize} saved={saved} setSaved={setSaved} />}
          {page === 'library' && <LibraryPage query={query} setQuery={setQuery} openReader={openReader} packPrepared={profilePackPrepared} sharedDocuments={sourceDocuments.filter(document => documentAudiences[document.id]?.includes(activeProfile.id))} />}
          {page === 'cned' && <CnedPage query={query} setQuery={setQuery} openReader={openReader} />}
          {page === 'parent' && <ParentPage children={childProfiles} sourceDocuments={sourceDocuments} documentAudiences={documentAudiences} updateDocumentAudience={updateDocumentAudience} onUpload={addSourceDocument} planRecipients={planRecipients} setPlanRecipients={setPlanRecipients} recipientsReady={selectedRecipientsReady} recipientsHaveDocuments={selectedRecipientsHaveDocuments} readyCount={selectedReadyCount} onPrepare={prepareForSelectedChildren} selectedWeeks={selectedWeeks} setSelectedWeeks={setSelectedWeeks} onOpenChild={() => switchProfile(profiles.find(profile => profile.role === 'child') ?? profiles[0])} />}
          {page === 'settings' && <ProfileSettingsPage profiles={profiles} activeProfileId={activeProfileId} updateProfile={updateProfile} onCreate={profile => { setProfiles(current => [...current, profile]); switchProfile(profile) }} onBack={() => selectPage(isParent ? 'parent' : 'home')} />}
          {page === 'words' && <WordsPage openReader={openReader} />}
        </div>
      </main>
    </div>
  )
}

function HomePage({ openReader, setPage, packPrepared, selectedWeeks, childName }: { openReader: (title?: string) => void; setPage: (page: Page) => void; packPrepared: boolean; selectedWeeks: number[]; childName: string }) {
  const todayLabel = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()).toLocaleUpperCase('fr-FR')
  return <div className="home-page page-enter">
    <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-star">✳</span> {todayLabel}</div><h1>Bonjour {childName} <span className="wave">✳</span></h1><p className="welcome-subtitle">Tu as envie d’un petit moment de lecture ?</p></div><div className="weather-note"><span className="weather-sun">☀</span><span>Un peu de lecture,<br />où que tu sois.</span></div></div>

    {packPrepared ? <section className="continue-card">
      <div className="continue-art" aria-hidden="true"><div className="sun-shape" /><div className="hill hill-back" /><div className="hill hill-front" /><div className="book-shape"><div /><div /></div><span className="art-star star-one">✳</span><span className="art-star star-two">✦</span></div>
      <div className="continue-copy"><div className="card-kicker"><span className="kicker-dot" /> EXEMPLE SÉLECTIONNÉ PAR TON PARENT</div><h2>Les Hiboux</h2><p>Poème <span className="meta-divider">·</span> Module 3</p><div className="reading-progress"><div className="progress-track"><span /></div><span>Aperçu de l’activité</span></div><button className="primary-button continue-button" onClick={() => openReader('Les Hiboux')}><BookOpen size={15} /> Ouvrir l’aperçu <ArrowRight size={16} /></button></div>
      <div className="continue-side"><div className="page-sticker">POÈME<br /><span>PAGE 28</span></div><span className="tiny-label">EXEMPLE · RECUEIL CE2</span></div>
    </section> : <section className="continue-card child-waiting-card"><div className="continue-art" aria-hidden="true"><div className="sun-shape" /><div className="hill hill-back" /><div className="hill hill-front" /><div className="book-shape"><div /><div /></div></div><div className="continue-copy"><div className="card-kicker"><span className="kicker-dot" /> TON COIN LECTURE</div><h2>Ton parent prépare les lectures</h2><p>Quand c’est prêt, tes activités apparaîtront ici.</p><button className="primary-button continue-button" onClick={() => setPage('activities')}><BookOpen size={15} /> Voir mes activités <ArrowRight size={16} /></button></div></section>}

    {packPrepared && <button className="prepared-pack-banner" onClick={() => setPage('activities')}><span className="prepared-pack-check"><Check size={16} /></span><span><strong>Ton parent a sélectionné le Module 3</strong><small>Voici l’aperçu des activités et des textes associés.</small></span><ArrowRight size={17} /></button>}
    <div className="section-heading"><div><h2>Ton petit coin lecture</h2><p>Tout ce qu’il te faut, au même endroit.</p></div><span className="section-doodle">✳</span></div>
    <div className="shortcut-grid">
      <button className="shortcut-card card-cream" onClick={() => setPage('library')}><div className="shortcut-icon icon-coral"><Library size={20} /></div><span className="shortcut-label">EXPLORER</span><strong>Ma bibliothèque</strong><p>Tous tes livres et tes textes</p><span className="shortcut-arrow"><ArrowUpRight size={17} /></span><div className="card-decoration deco-sun">✳</div></button>
      <button className="shortcut-card card-mint" onClick={() => setPage('activities')}><div className="shortcut-icon icon-green"><BookOpen size={20} /></div><span className="shortcut-label">À L’ÉCOLE</span><strong>Mes activités</strong><p>{packPrepared ? 'Ce que ton parent a préparé' : 'Tes activités apparaîtront ici'}</p><span className="shortcut-arrow"><ArrowUpRight size={17} /></span><div className="mini-book-decoration"><BookOpen size={49} /></div></button>
      <button className="shortcut-card card-lilac" onClick={() => setPage('words')}><div className="shortcut-icon icon-purple"><Bookmark size={19} /></div><span className="shortcut-label">TES DÉCOUVERTES</span><strong>Mes mots</strong><p>4 mots dans cet exemple</p><span className="shortcut-arrow"><ArrowUpRight size={17} /></span><div className="card-decoration deco-spark">✦</div></button>
    </div>

    <div className="bottom-panels"><section className="week-panel"><div className="panel-heading"><div><span className="panel-kicker">TON ESPACE</span><h3>Activités sélectionnées</h3></div><button className="text-link" onClick={() => setPage('activities')}>Ouvrir <ArrowRight size={14} /></button></div>{packPrepared ? <><div className="week-row"><div className="week-date"><span>MOD.</span><strong>3</strong></div><div className="week-task"><strong>Les Hiboux</strong><span>Exemple · {selectedWeeks.length} semaine{selectedWeeks.length > 1 ? 's' : ''} sélectionnée{selectedWeeks.length > 1 ? 's' : ''}</span></div><span className="task-check"><Check size={15} /></span></div><div className="week-row"><div className="week-date date-muted"><span>DÉMO</span><strong>↗</strong></div><div className="week-task"><strong>Consigne et texte associés</strong><span>Aperçu choisi par ton parent</span></div><ChevronRight size={17} className="muted-icon" /></div></> : <div className="child-home-empty">Ton parent choisira tes activités ici. Elles apparaîtront ensuite dans ton espace.</div>}</section>
      <section className="word-panel"><div className="word-panel-top"><span className="panel-kicker">TON CARNET DE MOTS</span><span className="word-spark">✳</span></div><div className="word-of-day">Tes découvertes</div><div className="word-translation">Les mots enregistrés pendant tes lectures apparaîtront ici.</div><p className="word-example">Tu pourras les réécouter et les réviser quand tu veux.</p><button className="listen-link" onClick={() => setPage('words')}><Bookmark size={15} /> Ouvrir mon carnet</button></section></div>
    <footer className="home-footer"><span>Un espace de lecture pensé pour les enfants</span><span>Maquette interactive <span className="footer-flower">✿</span></span></footer>
  </div>
}

function ChildActivitiesPage({ packPrepared, selectedWeeks, openReader }: { packPrepared: boolean; selectedWeeks: number[]; openReader: (title?: string) => void }) {
  const cahierPages: Record<number, number> = { 1: 15, 2: 42, 3: 70, 4: 100 }
  return <div className="child-activities-page page-enter"><div className="eyebrow">APERÇU DE TON ESPACE</div><h1>Mes activités<span className="title-period">.</span></h1><p className="welcome-subtitle">Ici, tu retrouveras ce que ton parent choisit pour toi.</p>
    {packPrepared ? <><div className="child-pack-heading"><div><span className="child-pack-check"><Check size={16} /></span><div><strong>Module 3 · exemple sélectionné</strong><small>Les activités retenues par ton parent apparaissent ici.</small></div></div><span>{selectedWeeks.length} semaine{selectedWeeks.length > 1 ? 's' : ''}</span></div><div className="child-activity-list">{selectedWeeks.map(week => <article key={week} className="child-activity-card"><div className="child-activity-week"><span>SEMAINE</span><strong>{week}</strong></div><div className="child-activity-content"><span>LECTURE · MODULE 3</span><h2>Lis le poème « Les Hiboux »</h2><p>Ouvre l’aperçu du texte associé à cette activité.</p><small>Cahier de bord · page {cahierPages[week]}</small></div><button className="primary-button" onClick={() => openReader('Les Hiboux')}><BookOpen size={16} /> Ouvrir le texte</button></article>)}</div></> : <section className="child-activities-empty"><div className="empty-book-icon"><BookOpen size={24} /></div><h2>Ton parent choisit tes activités</h2><p>Quand les semaines et les textes seront sélectionnés, tu les retrouveras directement ici. Tu n’auras pas besoin de chercher dans les documents.</p><span><CloudOff size={15} /> Aperçu du futur parcours hors ligne.</span></section>}
  </div>
}

function AudienceSelector({ children, selected, onChange }: { children: Profile[]; selected: string[]; onChange: (ids: string[]) => void }) {
  const allSelected = children.length > 0 && children.every(child => selected.includes(child.id))
  const toggle = (id: string) => onChange(selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id])
  return <div className="audience-selector"><span>Visible dans :</span><button className={`audience-chip audience-all ${allSelected ? 'selected' : ''}`} onClick={() => onChange(allSelected ? [] : children.map(child => child.id))}>{allSelected ? <Check size={11} /> : null}Tous</button>{children.map(child => <button key={child.id} className={`audience-chip ${selected.includes(child.id) ? 'selected' : ''}`} onClick={() => toggle(child.id)}>{selected.includes(child.id) && <Check size={11} />}{child.name}</button>)}</div>
}

function ParentPage({ children, sourceDocuments, documentAudiences, updateDocumentAudience, onUpload, planRecipients, setPlanRecipients, recipientsReady, recipientsHaveDocuments, readyCount, onPrepare, selectedWeeks, setSelectedWeeks, onOpenChild }: { children: Profile[]; sourceDocuments: SourceDocument[]; documentAudiences: Record<string, string[]>; updateDocumentAudience: (id: string, audience: string[]) => void; onUpload: (file?: File) => void; planRecipients: string[]; setPlanRecipients: (ids: string[]) => void; recipientsReady: boolean; recipientsHaveDocuments: boolean; readyCount: number; onPrepare: () => void; selectedWeeks: number[]; setSelectedWeeks: (weeks: number[]) => void; onOpenChild: () => void }) {
  const percentage = planRecipients.length ? Math.round(readyCount / planRecipients.length * 100) : 0
  const missingDocuments = children.filter(child => planRecipients.includes(child.id) && !['recueil', 'module3'].every(id => documentAudiences[id]?.includes(child.id))).map(child => child.name)
  return <div className="parent-page page-enter">
    <div className="parent-welcome"><div><div className="eyebrow">PROFIL PARENT · FRANÇAIS</div><h1>Préparer la navigation<span className="title-period">.</span></h1><p>Ajoute des ressources et associe-les aux profils enfants concernés.</p></div><div className="parent-wifi"><span className="status-dot" /> Maquette interactive</div></div>
    <section className="voyage-card"><div className="voyage-card-main"><div className="voyage-icon"><Sparkles size={20} /></div><div><span className="panel-kicker">À PRÉPARER AVANT LE DÉPART</span><h2>Partage des ressources par enfant</h2><p>Un même document peut être partagé avec tous les enfants ou certains profils seulement.</p></div></div><div className="voyage-progress"><div><span>Aperçus simulés</span><strong>{readyCount} sur {planRecipients.length}</strong></div><div className="voyage-track"><span style={{ width: `${percentage}%` }} /></div></div></section>
    <div className="parent-grid">
      <section className="parent-panel upload-panel"><div className="parent-panel-title"><div><span className="panel-kicker">1 · DOCUMENT PAR DOCUMENT</span><h2>Ressources d’exemple</h2></div><span className="parent-count">{sourceDocuments.length} fichier{sourceDocuments.length > 1 ? 's' : ''}</span></div><p className="document-audience-intro">Choisis quels profils peuvent accéder à chacun de ces documents.</p>{sourceDocuments.map(document => <article className="parent-document-card" key={document.id}><div className="parent-document-heading"><div className="file-type-badge">{document.type}</div><div className="parent-file-name"><strong>{document.name}</strong><span>{document.detail}</span></div><Check size={16} className="ready-check" /></div><AudienceSelector children={children} selected={documentAudiences[document.id] ?? []} onChange={ids => updateDocumentAudience(document.id, ids)} /></article>)}<label className="parent-upload-button"><FilePlus2 size={16} /> Choisir un document<input type="file" accept=".pdf,.doc,.docx,.txt" onChange={event => onUpload(event.target.files?.[0])} /></label><p className="parent-help">Dans cette maquette, seul le nom du fichier est affiché ; son contenu n’est pas importé ni analysé.</p></section>
      <section className="parent-panel pack-panel"><div className="parent-panel-title"><div><span className="panel-kicker">2 · PRÉPARER LES ACTIVITÉS</span><h2>Semaines du cahier · module 3</h2></div><span className="parent-count">CE2</span></div><p className="programme-explainer"><strong>Le cahier contient les consignes ; le recueil contient les textes.</strong> L’application les relie, par exemple la consigne « Les Hiboux » au poème du recueil. Choisis les semaines, puis les enfants qui recevront ce travail.</p><div className="plan-recipient-block"><strong>Pour quels profils préparer ce module ?</strong>{children.length ? <AudienceSelector children={children} selected={planRecipients} onChange={setPlanRecipients} /> : <span className="no-child-profiles">Crée d’abord un profil enfant dans Réglages.</span>}</div><div className="week-pick-list">{[1, 2, 3, 4].map(week => <button key={week} className={`week-pick ${selectedWeeks.includes(week) ? 'week-pick-selected' : ''}`} onClick={() => setSelectedWeeks(selectedWeeks.includes(week) ? selectedWeeks.filter(item => item !== week) : [...selectedWeeks, week].sort())}><span className="week-pick-check">{selectedWeeks.includes(week) && <Check size={12} />}</span>Semaine {week}</button>)}</div><div className="pack-includes"><span>Chaque enfant sélectionné recevra :</span><div><Check size={13} /> ses consignes du cahier</div><div><Check size={13} /> les textes qui lui sont attribués</div><div><Check size={13} /> audio et traduction, si disponibles</div></div>{missingDocuments.length > 0 && <p className="missing-doc-warning">Pour préparer le module, attribue le recueil et le cahier à : {missingDocuments.join(', ')}.</p>}<button className="prepare-button" disabled={!selectedWeeks.length || !planRecipients.length || !recipientsHaveDocuments} onClick={onPrepare}>{recipientsReady ? <Check size={16} /> : <Sparkles size={16} />}{recipientsReady ? 'Préparation simulée · actualiser' : `Simuler la préparation pour ${planRecipients.length} enfant${planRecipients.length > 1 ? 's' : ''}`}</button>{recipientsReady && <p className="prepared-confirmation">Aperçu prêt pour les profils sélectionnés ; aucun fichier n’a été traité.</p>}</section>
    </div>
    <section className="parent-activity-preview"><div className="preview-icon"><BookOpen size={17} /></div><div><span className="panel-kicker">EXEMPLE · EXERCICE ET TEXTE ASSOCIÉ</span><strong>Module 3 · Les Hiboux</strong><span>Recueil, page 28 · le texte est repris dans plusieurs semaines.</span></div><button className="text-link" onClick={onOpenChild}>Voir un profil enfant <ArrowRight size={14} /></button></section>
    <div className="parent-privacy"><CloudOff size={15} /> Les attributions sont interactives dans cette maquette. Les fichiers et la préparation hors ligne ne sont pas encore traités.</div>
  </div>
}

function ProfileSettingsPage({ profiles, activeProfileId, updateProfile, onCreate, onBack }: { profiles: Profile[]; activeProfileId: string; updateProfile: (id: string, changes: Partial<Profile>) => void; onCreate: (profile: Profile) => void; onBack: () => void }) {
  const [name, setName] = useState('')
  const [role, setRole] = useState<Profile['role']>('child')
  const [language, setLanguage] = useState('Français')
  const [showForm, setShowForm] = useState(false)
  const createProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onCreate({ id: `profile-${Date.now()}`, name: trimmed, role, language: role === 'parent' ? language : 'Français' })
    setName('')
    setRole('child')
    setLanguage('Français')
    setShowForm(false)
  }
  return <div className="settings-page page-enter"><button className="back-button" onClick={onBack}><ArrowLeft size={16} /> Retour au profil</button><div className="eyebrow">RÉGLAGES · PROFILS FAMILIAUX</div><h1>Profils et langues<span className="title-period">.</span></h1><p className="welcome-subtitle">Chaque personne a son espace. La langue du parent est indépendante de celle des enfants.</p>
    <section className="settings-section"><div className="settings-heading"><div><h2>Profils de la famille</h2><p>Choisis la langue de chaque profil parent.</p></div><button className="primary-button" onClick={() => setShowForm(!showForm)}><Plus size={16} /> Créer un profil</button></div>
      <div className="settings-profile-list">{profiles.map(profile => <article key={profile.id} className={`settings-profile-card ${activeProfileId === profile.id ? 'profile-card-active' : ''}`}><div className={`avatar ${profile.role === 'parent' ? 'avatar-lilac' : 'avatar-blue'}`}>{profile.name.slice(0, 1).toUpperCase()}</div><div className="settings-profile-info"><input className="profile-name-input" aria-label={`Nom du profil ${profile.name}`} value={profile.name} onChange={event => updateProfile(profile.id, { name: event.target.value })} /><span>{profile.role === 'parent' ? 'Profil parent' : 'Profil enfant'}{activeProfileId === profile.id ? ' · profil actif' : ''}</span></div>{profile.role === 'parent' ? <label className="language-select-label">Langue du profil<select value={profile.language} onChange={event => updateProfile(profile.id, { language: event.target.value })}><option>Français</option><option>Русский</option><option>English</option><option>Latviešu</option></select></label> : <span className="child-language-tag">Interface enfant · français</span>}</article>)}</div>
      {showForm && <form className="create-profile-form" onSubmit={createProfile}><div className="form-title"><Plus size={17} /><strong>Nouveau profil</strong></div><label>Nom du profil<input autoFocus value={name} onChange={event => setName(event.target.value)} placeholder="Par exemple : Alex" required /></label><div className="form-row"><label>Type de profil<select value={role} onChange={event => setRole(event.target.value as Profile['role'])}><option value="child">Enfant</option><option value="parent">Parent</option></select></label>{role === 'parent' && <label>Langue du profil<select value={language} onChange={event => setLanguage(event.target.value)}><option>Français</option><option>Русский</option><option>English</option><option>Latviešu</option></select></label>}</div><div className="form-actions"><button type="button" className="outline-button" onClick={() => setShowForm(false)}>Annuler</button><button className="primary-button" type="submit"><Check size={15} /> Créer et ouvrir</button></div></form>}
    </section><div className="settings-note"><CloudOff size={16} /><span>Les profils et leurs réglages ne sont pas encore enregistrés. Toutes les pages de cette maquette restent en français.</span></div>
  </div>
}

function ReaderPage({ title, selectedWord, setSelectedWord, fontSize, setFontSize, saved, setSaved }: { title: string; selectedWord: string; setSelectedWord: (word: string) => void; fontSize: number; setFontSize: (size: number) => void; saved: boolean; setSaved: (saved: boolean) => void }) {
  const isHiboux = title === 'Les Hiboux'
  return <div className="reader-page page-enter">
    <div className="reader-topline"><button className="back-button"><ArrowLeft size={16} /> <span>Ma bibliothèque</span></button><div className="reader-tools"><button className="tool-button" onClick={() => setFontSize(Math.max(16, fontSize - 1))}>A<ArrowDown size={10} /></button><button className="tool-button" onClick={() => setFontSize(Math.min(28, fontSize + 1))}>A<ArrowUp size={10} /></button><span className="tool-divider" /><button className={`tool-button ${saved ? 'saved-tool' : ''}`} onClick={() => setSaved(!saved)} aria-label="Ajouter aux favoris"><Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /></button><button className="tool-button" aria-label="Plus d’options"><MoreHorizontal size={20} /></button></div></div>
    <div className="reader-layout"><article className="reading-column"><div className="story-meta"><span className="story-tag">{isHiboux ? 'POÈME' : 'FABLE'}</span><span>RECUEIL DE TEXTES · CE2</span><span>·</span><span>PAGE {isHiboux ? '28' : '42'}</span></div><h1 className="story-title">{title}<span className="title-period">.</span></h1><div className="author-line"><span className="author-rule" /> {isHiboux ? 'Support du recueil importé' : 'Jean de La Fontaine'} {!isHiboux && <span className="author-dates">(1621 — 1695)</span>}</div><div className="story-ornament"><span /> <span>✳</span> <span /></div>
      <div className="story-body" style={{ fontSize }}>
        {isHiboux ? <div className="sample-text-notice"><BookOpen size={22} /><strong>Le texte « Les Hiboux »</strong><span>Cette maquette montre où apparaîtra le texte complet du recueil. Le fichier source n’est pas encore analysé ni affiché.</span><span className="playing-indicator"><AudioLines size={14} /> EMPLACEMENT DU TEXTE</span></div> : <><p>{renderWords(readingText[0], selectedWord, setSelectedWord)}</p>
        <div className="audio-highlight"><p>{renderWords(readingText[1], selectedWord, setSelectedWord)}</p><span className="playing-indicator">EXEMPLE DE TEXTE</span></div>
        <p>{renderWords(readingText[2], selectedWord, setSelectedWord)}</p>
        <div className="moral"><span className="moral-flower">✿</span><p>« Tout flatteur vit aux dépens<br />de celui qui l’écoute. »</p><span>LA MORALE DE L’HISTOIRE</span></div></>}
      </div>
      <div className="reader-bottom"><span><span className="bottom-dot" /> Page 1 sur 2</span><div className="page-controls"><button aria-label="Page précédente"><ChevronLeft size={17} /></button><button aria-label="Page suivante"><ChevronRight size={17} /></button></div></div>
    </article>
    <aside className="reader-aside"><div className="audio-card"><div className="audio-card-top"><div className="audio-icon"><Headphones size={18} /></div><div><strong>Lecteur audio · démo</strong><span>Les commandes audio ne sont pas encore reliées.</span></div><button className="more-audio" aria-label="Options audio"><MoreHorizontal size={18} /></button></div><div className="audio-waveform" aria-label="Aperçu visuel d’une commande audio non connectée">{Array.from({ length: 47 }, (_, i) => <i key={i} style={{ height: `${7 + ((i * 17 + 11) % 22)}px` }} className={i < 17 ? 'wave-played' : ''} />)}</div><div className="audio-times"><span>—:—</span><span>—:—</span></div><div className="audio-controls"><button disabled aria-label="Reculer de dix secondes"><ArrowLeft size={16} /></button><button className="play-audio" disabled aria-label="Audio non disponible"><Play size={19} fill="currentColor" /></button><button disabled aria-label="Avancer de dix secondes"><ArrowRight size={16} /></button><button className="speed-button" disabled>—×</button></div></div>
      <div className="word-card"><div className="word-card-heading"><div className="word-card-icon"><Sparkles size={16} /></div><div><span>UN MOT À DÉCOUVRIR</span><small>Touche un mot dans le texte</small></div><button className="word-close" aria-label="Fermer la fiche"><X size={15} /></button></div><div className="selected-word-title">{selectedWord}<button aria-label="Audio non disponible" disabled><Volume2 size={17} /></button></div><div className="word-pronunciation">Exemple de prononciation <span>· verbe</span></div><div className="definition-box"><span>EN QUELQUES MOTS</span><p>Se poser sur une branche, un endroit élevé, pour s’y reposer.</p></div><div className="translation-box"><span>EXEMPLE DE TRADUCTION · RUSSE</span><p>уселся на высокую ветку</p></div><div className="example-box">Exemple de phrase autour du mot « <strong>{selectedWord}</strong> ».</div><button className="save-word-button" disabled><Bookmark size={15} /> Enregistrement bientôt</button></div>
      <div className="reader-tip"><span>✳</span><p>Tu peux toucher <strong>n’importe quel mot</strong> pour le découvrir !</p></div>
    </aside></div>
  </div>
}

function renderWords(text: string, selected: string, select: (word: string) => void) {
  return text.split(/(\s+)/).map((part, i) => {
    const clean = part.replace(/[«»“”.,!?;:]/g, '').toLocaleLowerCase('fr')
    const isWord = /\p{L}/u.test(clean)
    const active = isWord && clean === selected.toLocaleLowerCase('fr')
    return isWord ? <button key={i} className={`word-token ${active ? 'word-selected' : ''}`} onClick={() => select(clean)}>{part}</button> : <span key={i}>{part}</span>
  })
}

const moduleThreeReferences = [
  { week: 1, cahierPage: 15 },
  { week: 2, cahierPage: 42 },
  { week: 3, cahierPage: 70 },
  { week: 4, cahierPage: 100 },
]

function CnedPage({ query, setQuery, openReader }: { query: string; setQuery: (query: string) => void; openReader: (title?: string) => void }) {
  const [week, setWeek] = useState(1)
  const normalizedQuery = query.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const supportMatches = !normalizedQuery || ['les hiboux', 'hiboux', 'poeme', 'memoriser la fin', 'utilise le support', 'lis le texte']
    .some(term => term.normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(normalizedQuery) || normalizedQuery.includes(term.normalize('NFD').replace(/[\u0300-\u036f]/g, '')))
  const weekReference = moduleThreeReferences.find(reference => reference.week === week)!

  return <div className="cned-page page-enter">
    <div className="eyebrow">ESPACE PARENT · RESSOURCES SCOLAIRES</div>
    <h1>Retrouver un texte du CNED<span className="title-period">.</span></h1>
    <p className="welcome-subtitle">Cherche par titre ou par mots de la consigne, ou ouvre l’activité en cours.</p>

    <section className="cned-search-panel">
      <label htmlFor="cned-search">Quel texte ou quelle consigne cherches-tu ?</label>
      <div className="cned-search-input"><Search size={20} /><input id="cned-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ex. : Les Hiboux, “lis le poème”…" /><kbd>⌘ K</kbd></div>
      <span className="cned-search-hint">Dans cette maquette, la recherche utilise quelques exemples. La recherche complète dans les documents viendra ensuite.</span>
    </section>

    {query && <section className="cned-results-section" aria-live="polite">
      <div className="cned-section-title"><div><span className="panel-kicker">{query ? 'RECHERCHE DANS LES SUPPORTS' : 'SUPPORT REPÉRÉ DANS L’EXEMPLE'}</span><h2>{query ? 'Résultats' : 'Exemple de résultat'}</h2></div><span className="result-count">{query ? (supportMatches ? '1 texte trouvé' : 'Aucun résultat exact') : 'Démonstration'}</span></div>
      {supportMatches ? <article className="cned-result-card"><div className="result-book-icon"><BookOpen size={20} /></div><div className="result-main"><div className="result-eyebrow">POÈME · RECUEIL DE DOCUMENTS, TOME 1</div><h3>Les Hiboux</h3><p>Dans l’exemple du module 3, plusieurs activités renvoient à ce support.</p><div className="result-page-ref">Recueil · page 28 <span>·</span> Module 3 · semaines 1 à 4</div></div><button className="primary-button" onClick={() => openReader('Les Hiboux')}><BookOpen size={16} /> Ouvrir le texte</button></article> : <div className="cned-no-result">Aucun support ne correspond. Essaie un titre ou quelques mots de la consigne.</div>}
    </section>}

    <div className="cned-browse-heading"><div><span className="panel-kicker">OU PARCOURIR LE CAHIER</span><h2>Module 3 <span>·</span> Cahier de bord</h2></div><span className="sample-label">Exemple de maquette</span></div>
    <section className="cned-workspace">
      <div className="cned-week-list" aria-label="Choisir une semaine">
        {[1, 2, 3, 4].map(item => <button key={item} className={`cned-week-button ${week === item ? 'selected' : ''}`} onClick={() => setWeek(item)}><span className="week-number">0{item}</span><span>Semaine {item}</span><ChevronRight size={16} /></button>)}
      </div>
      <div className="cned-activity-area"><div className="activity-heading"><div><span className="panel-kicker">MODULE 3 · SEMAINE {week}</span><h3>Activités du cahier</h3></div><span className="activity-page-tag">Cahier, p. {weekReference.cahierPage}</span></div>
        <article className="activity-card"><div className="activity-number">L</div><div className="activity-copy"><span>LECTURE · SUPPORT ASSOCIÉ</span><strong>Consigne avec le poème « Les Hiboux »</strong><p>La référence du cahier ouvre le même texte du recueil.</p></div><button className="activity-open-button" onClick={() => openReader('Les Hiboux')} aria-label="Ouvrir l’aperçu du texte Les Hiboux"><BookOpen size={17} /><span>Ouvrir le texte</span><ArrowRight size={15} /></button></article>
        <div className="activity-source-note"><BookOpen size={15} /><span>Support correspondant : <strong>Les Hiboux</strong>, recueil tome 1, page 28.</span></div>
      </div>
    </section>
    <div className="cned-footnote"><Sparkles size={15} /><span>Recherche et parcours par activité mènent à la même fiche du texte. Les associations pourront être vérifiées si le cahier est ambigu.</span></div>
  </div>
}

function LibraryPage({ query, setQuery, openReader, packPrepared, sharedDocuments }: { query: string; setQuery: (query: string) => void; openReader: (title?: string) => void; packPrepared: boolean; sharedDocuments: SourceDocument[] }) {
  const books = (packPrepared ? [
    { title: 'Les Hiboux', author: 'Support du Module 3', type: 'POÈME · EXEMPLE', color: 'book-green', mark: '✿', page: '28', done: 'Aperçu de démonstration' },
  ] : []).filter(book => `${book.title} ${book.author} ${book.type}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="library-page page-enter"><div className="library-heading"><div><div className="eyebrow">TON PETIT COIN LECTURE</div><h1>Ma bibliothèque<span className="title-period">.</span></h1><p className="welcome-subtitle">Les textes associés aux activités choisies par ton parent.</p></div></div>
    <div className="library-toolbar"><div className="search-box"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Un titre, un auteur, un mot…" /><kbd>⌘ K</kbd></div><button className="filter-button"><ListFilter size={16} /> Filtrer <ChevronDown size={14} /></button><div className="view-toggle"><button className="view-active"><div className="grid-glyph" /></button><button><span className="list-glyph">☷</span></button></div></div>
    <div className="library-subheading"><span><strong>{books.length}</strong> textes <span className="subtle">dans ta bibliothèque</span></span><button className="sort-button">Récemment ajoutés <ChevronDown size={14} /></button></div>
    {sharedDocuments.length > 0 && <section className="child-shared-documents"><div className="child-shared-heading"><h2>Documents partagés avec toi</h2><span>Par ton parent</span></div>{sharedDocuments.map(document => <div className="child-shared-document" key={document.id}><div className="file-type-badge">{document.type}</div><div><strong>{document.name}</strong><span>{document.detail}</span></div><Check size={16} /></div>)}</section>}
    {books.length ? <div className="book-grid">{books.map(book => <button key={book.title} className="book-card" onClick={() => openReader('Les Hiboux')}><div className={`book-cover ${book.color}`}><span className="cover-label">{book.type}</span><span className="cover-mark">{book.mark}</span><span className="cover-title">{book.title}</span><span className="cover-author">{book.author}</span><span className="cover-page">{book.page}</span></div><div className="book-details"><div><span className="book-state-dot" />{book.done}<MoreHorizontal size={17} className="muted-icon" /></div><strong>{book.title}</strong><span>{book.author}</span></div></button>)}</div> : <div className="child-library-empty">{packPrepared ? 'Aucun texte ne correspond à ta recherche.' : sharedDocuments.length ? 'Les textes prêts à lire apparaîtront ici quand ton parent aura préparé les activités.' : 'Aucun texte n’a encore été préparé pour ta bibliothèque.'}</div>}
    {packPrepared && <section className="cned-shelf"><div className="shelf-icon"><BookOpen size={19} /></div><div><span className="panel-kicker">EXEMPLE SÉLECTIONNÉ PAR TON PARENT</span><h3>Module 3 · semaines {`1 à 4`}</h3><p>Aperçu des activités et des textes associés.</p></div></section>}
  </div>
}

function WordsPage({ openReader }: { openReader: (title?: string) => void }) {
  const words = [{ word: 'perché', pron: '[ pɛʁ.ʃe ]', type: 'verbe', translation: 'усевшийся на высоте', color: 'word-row-peach' }, { word: 'déguster', pron: '[ de.ɡys.te ]', type: 'verbe', translation: 'смаковать', color: 'word-row-green' }, { word: 'flatteur', pron: '[ fla.tœʁ ]', type: 'nom', translation: 'льстец', color: 'word-row-purple' }, { word: 'saisit', pron: '[ sɛ.zi ]', type: 'verbe', translation: 'схватил', color: 'word-row-blue' }]
  return <div className="words-page page-enter"><div className="library-heading"><div><div className="eyebrow">APERÇU DU CARNET DE MOTS</div><h1>Mes mots<span className="title-period">.</span></h1><p className="welcome-subtitle">Exemple de vocabulaire pour montrer à quoi ressemblera ton carnet.</p></div><button className="outline-button" disabled><Sparkles size={16} /> Révision bientôt</button></div><div className="word-summary"><div><span className="summary-number">4</span><span>mots dans cet exemple</span></div><div className="summary-divider" /><div className="summary-illustration">✳</div><p>Les vrais mots viendront<br />de tes lectures.</p></div><div className="word-list-heading"><h2>Exemple de carnet</h2><span className="demo-word-note">Contenu de démonstration</span></div><div className="saved-words">{words.map(item => <div key={item.word} className="saved-word-row"><div className={`word-letter ${item.color}`}>{item.word[0].toUpperCase()}</div><div className="saved-word-main"><strong>{item.word}</strong><span>{item.pron} <i>·</i> {item.type}</span></div><div className="saved-word-translation">{item.translation}</div><button className="icon-button word-list-audio" aria-label={`Audio non disponible pour ${item.word}`} disabled><Volume2 size={17} /></button><button className="word-source" onClick={() => openReader('Le Corbeau et le Renard')}>Texte d’exemple <ArrowUpRight size={13} /></button><span className="word-row-date">Démo</span></div>)}</div></div>
}

export default App
