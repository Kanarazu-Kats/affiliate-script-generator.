 "use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, BarChart3, Bell, Bookmark, Box, Check,
  ChevronDown, ChevronRight, Clapperboard, Clock3, FileText, Film,
  Home, Lightbulb, Link2, Menu, Plus, Search, Settings, Sparkles,
  Target, WandSparkles, X, Zap
} from "lucide-react";

type Project = { id: number; name: string; product: string; date: string; status: string };
const initialProjects: Project[] = [
  { id: 1, name: "Tas Selempang Pria Rizkibag Boyish", product: "Fashion pria", date: "Hari ini", status: "Siap dikembangkan" },
  { id: 2, name: "Botol Minum Minimalis", product: "Lifestyle", date: "Kemarin", status: "Draft" },
  { id: 3, name: "Lampu Meja LED", product: "Elektronik", date: "2 hari lalu", status: "Draft" },
];

const nav = [
  { label: "Workspace", items: [{ name: "Dashboard", icon: Home }, { name: "Product Analyzer", icon: Link2 }, { name: "Content Ideas", icon: Lightbulb }, { name: "Script Studio", icon: Clapperboard }] },
  { label: "Library", items: [{ name: "My Projects", icon: Box }, { name: "Saved Scripts", icon: Bookmark }] },
];

export default function HomePage() {
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileName, setProfileName] = useState("Creator");
  const [niche, setNiche] = useState("Fashion & Lifestyle");
  const [audience, setAudience] = useState("Gen Z, mahasiswa, pekerja muda");
  const [style, setStyle] = useState("Santai, jujur, dan relatable");
  const [productUrl, setProductUrl] = useState("");
  const [productName, setProductName] = useState("Tas Selempang Pria Rizkibag Boyish");
  const [notice, setNotice] = useState("");
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("asg-profile");
    if (saved) {
      const p = JSON.parse(saved);
      setProfileName(p.profileName || "Creator"); setNiche(p.niche || "Fashion & Lifestyle");
      setAudience(p.audience || ""); setStyle(p.style || "");
    }
    const savedProjects = localStorage.getItem("asg-projects");
    if (savedProjects) setProjects(JSON.parse(savedProjects));
  }, []);

  const saveProfile = () => {
    localStorage.setItem("asg-profile", JSON.stringify({ profileName, niche, audience, style }));
    setNotice("Profil affiliator berhasil disimpan di perangkat ini.");
  };

  const createProject = () => {
    if (!productName.trim()) { setNotice("Masukkan nama produk terlebih dahulu."); return; }
    const item = { id: Date.now(), name: productName, product: "Produk baru", date: "Baru saja", status: "Draft" };
    const updated = [item, ...projects];
    setProjects(updated); localStorage.setItem("asg-projects", JSON.stringify(updated));
    setNotice("Project produk berhasil dibuat. Tahap analisis AI akan ditambahkan berikutnya.");
    setActive("My Projects");
  };

  const filtered = useMemo(() => projects.filter(p => p.name.toLowerCase().includes(query.toLowerCase())), [projects, query]);

  const pageTitle: Record<string, string> = {
    Dashboard: "Dashboard", "Product Analyzer": "Product Analyzer", "Content Ideas": "Content Ideas",
    "Script Studio": "Script Studio", "My Projects": "My Projects", "Saved Scripts": "Saved Scripts", Settings: "Settings"
  };

  return (
    <main className="app-shell">
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Tutup menu" />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={21} /></div>
          <div><strong>asg<span>.</span></strong><small>CREATOR WORKSPACE</small></div>
          <button className="icon-button close-mobile" onClick={() => setMobileOpen(false)}><X size={18}/></button>
        </div>
        <div className="workspace-switch">
          <div className="workspace-avatar">A</div>
          <div className="workspace-copy"><strong>My Workspace</strong><small>Personal account</small></div>
          <ChevronDown size={16} className="muted"/>
        </div>
        {nav.map(group => <div className="nav-group" key={group.label}>
          <p className="nav-label">{group.label}</p>
          {group.items.map(item => {
            const Icon = item.icon;
            return <button key={item.name} className={`nav-item ${active === item.name ? "active" : ""}`} onClick={() => { setActive(item.name); setMobileOpen(false); }}>
              <Icon size={18}/><span>{item.name}</span>{item.name === "Content Ideas" && <span className="nav-count">999+</span>}
            </button>;
          })}
        </div>)}
        <div className="sidebar-bottom">
          <div className="prototype-card"><div className="prototype-icon"><Zap size={16}/></div><strong>Prototype mode</strong><p>Generator saat ini menggunakan data lokal. Integrasi AI menyusul.</p><span>VERSION 0.1.0</span></div>
          <button className={`nav-item ${active === "Settings" ? "active" : ""}`} onClick={() => setActive("Settings")}><Settings size={18}/><span>Settings</span></button>
          <div className="user-mini"><div className="user-avatar">C</div><div><strong>{profileName}</strong><small>Free workspace</small></div><ChevronDown size={16}/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="icon-button menu-mobile" onClick={() => setMobileOpen(true)}><Menu size={21}/></button>
          <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>{pageTitle[active] || active}</strong></div>
          <div className="top-actions"><span className="prototype-pill"><span/> Prototype</span><button className="icon-button"><Bell size={18}/></button><div className="top-avatar">C</div></div>
        </header>

        <div className="content">
          {notice && <div className="notice"><Check size={16}/>{notice}<button onClick={() => setNotice("")}><X size={15}/></button></div>}
          {active === "Dashboard" && <>
            <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR CREATOR WORKSPACE</div><h1>Make content that <span>converts.</span></h1><p className="subtitle">Ubah produk menjadi ide konten dan script affiliate yang siap dieksekusi.</p></div><button className="primary-button" onClick={() => setActive("Product Analyzer")}><Plus size={17}/> Buat project baru</button></div>
            <div className="hero-card"><div className="hero-copy"><div className="hero-tag"><Sparkles size={14}/> YOUR AI CREATIVE PARTNER</div><h2>Dari product link<br/>menjadi <em>content that sells.</em></h2><p>Mulai dari analisis produk, temukan angle yang menarik, lalu buat script lengkap dengan arahan visual.</p><button className="hero-button" onClick={() => setActive("Product Analyzer")}>Mulai buat konten <ArrowUpRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="floating-card card-ideas"><div className="float-icon mint"><Lightbulb size={18}/></div><div><strong>999+ ideas</strong><small>Content possibilities</small></div><span className="float-check"><Check size={13}/></span></div><div className="floating-card card-script"><div className="float-icon dark"><Clapperboard size={18}/></div><div><strong>Script Studio</strong><small>Scene by scene</small></div><span className="float-check"><Check size={13}/></span></div><div className="central-orb"><WandSparkles size={38}/><span>ASG</span></div><div className="sparkle s-one">✦</div><div className="sparkle s-two">✧</div></div></div>
            <div className="section-heading"><div><h3>Workspace overview</h3><p>Ringkasan aktivitas kontenmu.</p></div><span className="period-label"><Activity size={14}/> Personal workspace</span></div>
            <div className="stats-grid"><Stat icon={<Box size={18}/>} label="Total projects" value={String(projects.length).padStart(2,"0")} note="Produk tersimpan" tone="mint"/><Stat icon={<Lightbulb size={18}/>} label="Content ideas" value="999+" note="Target ide per produk" tone="purple"/><Stat icon={<FileText size={18}/>} label="Scripts created" value="—" note="Belum ada script" tone="peach"/><Stat icon={<BarChart3 size={18}/>} label="Content produced" value="—" note="Mulai dari project pertama" tone="blue"/></div>
            <div className="lower-grid"><div className="panel projects-panel"><div className="panel-heading"><div><h3>Recent projects</h3><p>Project yang terakhir kamu kerjakan.</p></div><button className="text-button" onClick={() => setActive("My Projects")}>Lihat semua <ArrowUpRight size={14}/></button></div><div className="project-list">{projects.slice(0,3).map(p => <div className="project-row" key={p.id}><div className="product-thumb"><Box size={20}/></div><div className="project-info"><strong>{p.name}</strong><small>{p.product} · {p.date}</small></div><span className="status-tag">{p.status}</span><ChevronRight size={16} className="muted"/></div>)}</div></div><div className="panel quick-panel"><div className="panel-heading"><div><h3>Quick start</h3><p>Mulai dari langkah sederhana.</p></div></div><button className="quick-action" onClick={() => setActive("Product Analyzer")}><div className="quick-icon mint"><Link2 size={18}/></div><div><strong>Analyze a product</strong><small>Masukkan link produk</small></div><ChevronRight size={16}/></button><button className="quick-action" onClick={() => setActive("Settings")}><div className="quick-icon lavender"><Target size={18}/></div><div><strong>Setup creator profile</strong><small>Atur niche dan audience</small></div><ChevronRight size={16}/></button></div></div>
            <div className="footer-note">ASG Prototype · Built for creators <span>Made to create, designed to convert.</span></div>
          </>}

          {active === "Product Analyzer" && <><PageIntro eyebrow="START WITH A PRODUCT" title="Product Analyzer" desc="Masukkan link produk untuk memulai project konten affiliate."/><div className="form-panel"><label>Product URL</label><div className="url-input"><Link2 size={18}/><input value={productUrl} onChange={e => setProductUrl(e.target.value)} placeholder="Tempel link produk Shopee, TikTok Shop, Tokopedia, dll."/></div><p className="helper">Prototype: URL disimpan sebagai referensi. Ekstraksi otomatis marketplace akan diintegrasikan pada tahap berikutnya.</p><label>Nama produk <span className="optional">Opsional untuk prototype</span></label><input className="text-input" value={productName} onChange={e => setProductName(e.target.value)} placeholder="Contoh: Tas Selempang Pria Rizkibag Boyish"/><div className="form-actions"><button className="primary-button" onClick={createProject}><Plus size={16}/> Buat project</button></div></div><div className="info-callout"><Sparkles size={18}/><div><strong>Berikutnya: AI Product Analysis</strong><p>Setelah integrasi AI, ASG akan merangkum kategori, fitur, manfaat, target pembeli, dan informasi yang perlu diverifikasi.</p></div></div></>}

          {active === "Settings" && <><PageIntro eyebrow="MAKE IT YOURS" title="Creator profile" desc="Simpan karakter kontenmu agar ide dan script berikutnya lebih konsisten."/><div className="form-panel profile-form"><div className="field-grid"><div><label>Nama creator</label><input className="text-input" value={profileName} onChange={e => setProfileName(e.target.value)}/></div><div><label>Niche utama</label><input className="text-input" value={niche} onChange={e => setNiche(e.target.value)}/></div></div><label>Target audience</label><textarea value={audience} onChange={e => setAudience(e.target.value)}/><label>Gaya konten</label><textarea value={style} onChange={e => setStyle(e.target.value)}/><div className="form-actions"><button className="primary-button" onClick={saveProfile}><Check size={16}/> Simpan profil</button></div></div></>}

          {active === "My Projects" && <><PageIntro eyebrow="YOUR LIBRARY" title="My Projects" desc="Semua produk dan project kontenmu tersimpan di sini."/><div className="library-toolbar"><div className="search-box"><Search size={17}/><input placeholder="Cari project..." value={query} onChange={e => setQuery(e.target.value)}/></div><button className="primary-button" onClick={() => setActive("Product Analyzer")}><Plus size={16}/> Project baru</button></div><div className="panel all-projects">{filtered.map(p => <div className="project-row" key={p.id}><div className="product-thumb"><Box size={20}/></div><div className="project-info"><strong>{p.name}</strong><small>{p.product} · {p.date}</small></div><span className="status-tag">{p.status}</span><ChevronRight size={16}/></div>)}{filtered.length === 0 && <p className="empty">Belum ada project yang cocok dengan pencarian.</p>}</div></>}

          {(active === "Content Ideas" || active === "Script Studio" || active === "Saved Scripts") && <><PageIntro eyebrow="COMING IN THE NEXT BUILD" title={active} desc={active === "Content Ideas" ? "Temukan ratusan angle kreatif yang sesuai dengan produk dan audience-mu." : active === "Script Studio" ? "Ubah ide terpilih menjadi script lengkap dengan timestamp dan arahan visual." : "Kumpulan script pilihanmu akan tersimpan di sini."}/><div className="coming-card"><div className="coming-icon"><WandSparkles size={28}/></div><h2>{active === "Content Ideas" ? "Your next big idea starts here." : active === "Script Studio" ? "Lights, camera, conversion." : "Your scripts, all in one place."}</h2><p>Modul ini sedang disiapkan. Kita akan membangunnya setelah fondasi dashboard dan profil selesai.</p><button className="primary-button" onClick={() => setActive("Product Analyzer")}>Mulai dari product analyzer <ArrowUpRight size={16}/></button></div></>}
        </div>
      </section>
    </main>
  );
}

function Stat({ icon, label, value, note, tone }: { icon: React.ReactNode; label: string; value: string; note: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><small>{note}</small></div>;
}
function PageIntro({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return <div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot"/>{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>;
}