import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, X, Mail, CloudSun, Pill, ShoppingBag, Wallet, ExternalLink, Award, Download } from "lucide-react";
import "./App.css";

// Replace these later. Files go in /public, e.g. "/photo.jpg" and "/resume.pdf".
const PHOTO = "";
const RESUME = "";

const EMAIL = "aradhana.cornelius@gmail.com";
const NAV = ["Home", "About", "Education", "Skills", "Projects", "Experience", "Achievements", "Certifications", "Contact"];

const PROJECTS = [
  { title: "Climate – Weather Application", Icon: CloudSun, color: "#A78BFA", url: "https://cloud-weather-chi.vercel.app/",
    text: "A weather application that provides weather-related information through a clean and user-friendly interface." },
  { title: "MediCare – Medicine Reminder", Icon: Pill, color: "#FF718B", url: "https://medicare-frontend-r9zs.onrender.com/", featured: true,
    text: "A MERN stack medicine reminder application designed to help users manage their medicines and daily medication schedules.",
    features: ["User registration and login", "Add, edit and delete medicines", "Medicine dosage and schedule management", "Daily medicine timeline", "Taken, missed and upcoming dose tracking", "Medicine stock monitoring", "History and adherence calendar", "CareCircle caregiver connection", "Easy-read mode", "Light and dark themes"],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "CSS"] },
  { title: "E-commerce Website", Icon: ShoppingBag, color: "#FFB86B", url: "https://milestone-project-2-178f.onrender.com",
    text: "An e-commerce website project designed to provide a convenient online shopping experience." },
  { title: "Expense Tracker", Icon: Wallet, color: "#A78BFA", url: "https://milestone-project-1.onrender.com/",
    text: "An expense tracking application designed to help users manage and monitor their expenses." },
];

const EDUCATION = [
  ["Prathyusha Engineering College", "B.Tech Information Technology, 2024–2028", "CGPA: 8.14/10 through 5th semester"],
  ["Velammal Matric Hr. Sec. School", "Higher Secondary, 2024"],
  ["Velammal Matric Hr. Sec. School", "SSLC, 2022"],
];

const SKILLS = {
  Design: ["Figma", "Canva", "UI Design", "Poster Design", "Typography", "Layout Design"],
  Development: ["HTML", "CSS", "JavaScript", "React Fundamentals", "Python (Basic)"],
  "Other Skills": ["MS Office", "Basic Video Editing"],
};

const CERTS = [
  ["Cursa", "Web and Desktop App UI Design in Figma", "https://drive.google.com/file/d/1mbwbTxdSyYJMQQ-4LHP51d4penpyrWiA/view?usp=sharing"],
  ["Cursa", "User Interface Design", "https://drive.google.com/file/d/1pxAhYVlxlsaLFgwdVRaBTR0q7pve5zi8/view?usp=sharing"],
  ["AWS Academy", "Essentials of Prompt Engineering", "https://drive.google.com/file/d/10O6mFzdg-B8_V7Kd73vcmqh-MTZfpghr/view?usp=drive_link"],
];

const ext = { target: "_blank", rel: "noopener noreferrer" };

const Svg = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const Socials = () => (
  <div className="socials">
    <a href="https://github.com/aradhanacornelius" {...ext} aria-label="GitHub"><Svg><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.7 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" /></Svg></a>
    <a href="https://www.linkedin.com/in/aradhana-m-85a699305/" {...ext} aria-label="LinkedIn"><Svg><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></Svg></a>
  </div>
);

const Section = ({ id, title, children }) => (
  <motion.section id={id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6 }}>
    <h2>{title}</h2>
    {children}
  </motion.section>
);

function Modal({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const items = ref.current.querySelectorAll("a, button");
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    ref.current.querySelector("button").focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, []);

  return (
    <motion.div className="backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div ref={ref} className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, scale: 0.95 }}>
        <button className="icon-btn close" onClick={onClose} aria-label="Close"><X /></button>
        <h3 id="modal-title">{project.title}</h3>
        <p>{project.text}</p>
        {project.features && <><h4>Main features</h4><ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul></>}
        {project.tech && <><h4>Technologies used</h4><div className="chips">{project.tech.map((t) => <span key={t}>{t}</span>)}</div></>}
        <div className="actions">
          <a className="btn primary" href={project.url} {...ext}>Live Demo <ExternalLink size={16} /></a>
          {project.repo && <a className="btn" href={project.repo} {...ext}>GitHub</a>}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [project, setProject] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      NAV.forEach((n) => {
        const el = document.getElementById(n.toLowerCase());
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = el.id;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
  };

  const links = (indicator) => NAV.map((n) => {
    const id = n.toLowerCase();
    return (
      <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={active === id ? "on" : ""}>
        {n}
        {indicator && active === id && <motion.i layoutId="indicator" />}
      </a>
    );
  });

  return (
    <MotionConfig reducedMotion="user">
      <header>
        <a className="logo" href="#home">Aradhana M.</a>
        <nav className={open ? "open" : ""}>{links(true)}</nav>
        <button className="icon-btn menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </header>

      <main>
        <div id="home" className="hero">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="hello">Hello, I'm</p>
            <h1>Aradhana M.</h1>
            <p className="tagline"><span>Designing</span> ideas. Building <span>experiences.</span></p>
            <div className="actions">
              <a className="btn primary" href="#projects">Explore My Work</a>
              <a className="btn" href="#contact">Get in Touch</a>
              {RESUME && <a className="btn" href={RESUME} download><Download size={16} /> Resume</a>}
            </div>
          </motion.div>
          <motion.div className="art" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
            <motion.div className="orbit" animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}><i /><i /></motion.div>
            <motion.div className="blob" animate={{ y: [0, -16, 0], rotate: [0, 8, 0] }} transition={{ duration: 8, repeat: Infinity }} />
            <div className="photo">{PHOTO ? <img src={PHOTO} alt="Aradhana M." /> : <span>Your photo</span>}</div>
          </motion.div>
        </div>

        <Section id="about" title="About me">
          <div className="two">
            <p className="lead">I'm a B.Tech Information Technology student interested in UI/UX design, creative visual design and web development.</p>
            <ul className="interests">{["UI/UX design", "Creating user-friendly interfaces", "Figma and Canva", "Frontend development", "Creative problem-solving"].map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </Section>

        <Section id="education" title="Education">
          <ol className="timeline">{EDUCATION.map(([school, course, note]) => <li key={course}><h3>{school}</h3><p>{course}</p>{note && <p className="peach">{note}</p>}</li>)}</ol>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid three">{Object.entries(SKILLS).map(([group, list]) => <div className="card" key={group}><h3>{group}</h3><div className="chips">{list.map((s) => <span key={s}>{s}</span>)}</div></div>)}</div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid two">{PROJECTS.map((p, i) => (
            <motion.button key={p.title} className={`card project ${p.featured ? "featured" : ""}`} style={{ "--c": p.color }} whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }} onClick={() => setProject(p)}>
              <span className="num">0{i + 1}</span><p.Icon size={34} />
              <strong>{p.title}</strong><span>{p.text}</span>
              <b>View details</b>
            </motion.button>
          ))}</div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            <li>
              <h3>Graphic Design Intern, Plant Green Inertia</h3>
              <ul><li>One-month offline internship.</li><li>Designed five creative posters using Canva.</li><li>Followed brand colours and visual themes.</li><li>Improved graphic design and visual communication skills.</li></ul>
              <a className="btn" href="https://drive.google.com/drive/folders/1uF0fMsx5W8bMBSUvPf5SR2wf11gkeVID?usp=drive_link" {...ext}>View Internship Work</a>
            </li>
          </ol>
          <div className="card">
            <h3>Training: SHE BUILDS, GUVI & Oracle</h3>
            <ul><li>HTML, CSS and JavaScript fundamentals.</li><li>React fundamentals.</li><li>Software Development Life Cycle.</li></ul>
          </div>
        </Section>

        <Section id="achievements" title="Achievements">
          <div className="card"><h3>SmartCampus 360, IoT Hackathon</h3><p>Participated as part of a four-member team.</p><p>Contributed to UI/UX design using Figma.</p></div>
        </Section>

        <Section id="certifications" title="Certifications">
          <div className="grid three">{CERTS.map(([issuer, name, url]) => <div className="card cert" key={url}><Award /><h3>{name}</h3><p>{issuer}</p><a className="btn" href={url} {...ext}>View Certificate</a></div>)}</div>
        </Section>

        <Section id="contact" title="Get in touch">
          <div className="two">
            <div>
              <p className="lead">Have an opportunity or an idea? Write to me.</p>
              <a className="email" href={`mailto:${EMAIL}`}><Mail size={18} /> {EMAIL}</a>
              <Socials />
            </div>
            <form className="card" onSubmit={send}>
              <label>Name<input name="name" required /></label>
              <label>Email<input name="email" type="email" required /></label>
              <label>Message<textarea name="message" rows="4" required /></label>
              <button className="btn primary">Open in email app</button>
            </form>
          </div>
        </Section>
      </main>

      <footer>
        <h3>Aradhana M.</h3>
        <p>Designing ideas. Building experiences.</p>
        <div className="foot-links">{links(false)}</div>
        <Socials />
        <p>© {new Date().getFullYear()} Aradhana M.</p>
      </footer>

      <AnimatePresence>{project && <Modal project={project} onClose={() => setProject(null)} />}</AnimatePresence>
    </MotionConfig>
  );
}
