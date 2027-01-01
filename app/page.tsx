import Image from "next/image";
import { Architecture, Launch } from "./Cloud";
import portrait from "../jeeya_cutout.png";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>
);

const skills = [
  { number: "01", title: "Cloud computing", detail: "Learning how cloud platforms can make services more reliable and accessible." },
  { number: "02", title: "Amazon Web Services", detail: "Exploring AWS services, architecture, and the fundamentals of cloud infrastructure." },
  { number: "03", title: "Problem solving", detail: "Curious by nature, with a steady approach to learning and working through challenges." },
  { number: "04", title: "Team leadership", detail: "A class representative throughout her studies, supporting classmates and communication." },
];

export default function Home() {
  return (
    <main>
      <Launch />
      <header className="site-header wrap">
        <a className="brand" href="#home" aria-label="Jeeya Maharjan home"><span className="brand-mark">JM<span>.</span></span><span className="brand-copy"><b>Jeeya Maharjan</b><small>Cloud Engineering Student</small></span></a>
        <nav aria-label="Main navigation"><a className="active" href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Projects</a><a href="#certifications">Certificates</a><a href="#contact">Contact</a></nav>
        <a className="header-link" href="#contact">Let’s connect <Arrow diagonal /></a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> CLOUD ENGINEERING · KATHMANDU, NEPAL</p>
          <h1>Hello, I’m<br /><span>Jeeya Maharjan.</span></h1>
          <p className="hero-subtitle">Student. Class representative. Future cloud engineer.</p>
          <p className="hero-description">I’m an enthusiastic learner with a strong interest in AWS and cloud computing. I enjoy taking on new challenges, supporting my community, and building ideas that can make a difference.</p>
          <div className="hero-actions"><a className="button button-red" href="#work">Explore my work <Arrow /></a><a className="button button-light" href="#about">A little about me <Arrow diagonal /></a></div>
          <div className="hero-note"><span className="note-line" /> Always learning, always building</div>
        </div>
        <div className="hero-art hero-portrait" aria-label="Portrait of Jeeya Maharjan">
          <div className="portrait-orbit" />
          <svg className="net" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M12 22 H30 L50 50 M88 30 H72 L50 50 M10 70 H28 L50 50 M90 74 H70 L50 50" /></svg>
          {["EC2", "S3", "RDS", "SNS"].map((n) => <span className={`chip chip-${n}`} key={n}>{n}</span>)}
          <Image className="hero-portrait-image" src={portrait} alt="Jeeya Maharjan" fill priority sizes="(max-width: 650px) 100vw, 45vw" />
          <span className="hero-portrait-label">Jeeya Maharjan <i>✳</i></span>
          <span className="hero-portrait-note">LEARNING · LEADING · GROWING</span>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO DISCOVER</span><i /></a>
      </section>

      <section className="intro-strip"><div className="wrap strip-inner"><span>STUDENT AT LBEF COLLEGE</span><i /><span>CLASS REPRESENTATIVE</span><i /><span>AWS & CLOUD ENTHUSIAST</span><i /><span>BASED IN KATHMANDU</span></div></section>

      <section className="about-section wrap" id="about">
        <div className="about-visual"><div className="about-backdrop"><span className="big-number">01</span><div className="about-stamp">LEARN<br />· LEAD ·<br />GROW</div><div className="orbit-label">MEHPI, KATHMANDU <span>↗</span></div><div className="about-shape"><span className="shape-dot dot-a" /><span className="shape-dot dot-b" /><span className="shape-dot dot-c" /><div className="shape-core">J<span>.</span></div></div></div></div>
        <div className="about-copy"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Driven to learn.<br /><span>Ready to make an impact.</span></h2><p className="body-copy">I’m studying at Lord Buddha Education Foundation (LBEF) College, where I’ve grown into both a dedicated student and a dependable class representative throughout my time there.</p><p className="body-copy">I’m especially drawn to AWS and cloud computing, and I’m eager to keep exploring how technology can solve real problems. I’m proud to be a class topper, but I believe there’s always more to learn.</p><div className="about-facts"><div><b>01</b><span>Class representative<br />throughout my studies</span></div><div><b>∞</b><span>Curiosity for what’s<br />next in technology</span></div><div><b>100%</b><span>Committed to learning<br />and growing</span></div></div><a className="text-link" href="#contact">Get to know me <Arrow /></a></div>
      </section>

      <section className="skills-section" id="skills"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">WHAT I BRING</p><h2>Skills in progress.<br /><span>Ambition in motion.</span></h2></div><p className="section-intro">Every new concept is a chance to grow. Here are the areas I’m exploring and the strengths I bring to every team.</p></div><div className="skill-grid">{skills.map((skill) => <article className="skill-card" key={skill.number}><div className="skill-card-top"><span className="skill-number">{skill.number}</span><span className="skill-arrow"><Arrow diagonal /></span></div><h3>{skill.title}</h3><p>{skill.detail}</p><div className="skill-accent"><i /></div></article>)}</div></div></section>

      <section className="work-section wrap" id="work"><div className="section-heading work-heading"><div><p className="eyebrow">A PROJECT I CARE ABOUT</p><h2>Building for<br /><span>better care.</span></h2></div><p className="section-intro">A student project shaped around a simple belief: healthcare feels better when everyone is connected.</p></div><article className="project-card"><div className="project-visual"><div className="project-topline"><span>FEATURED PROJECT</span><span>01 / 01</span></div><div className="project-emblem"><div className="emblem-cross">+</div><span>mero<br /><b>swasthya</b></span></div><div className="patient-ui"><div className="ui-header"><span className="ui-avatar">JM</span><span>Care overview<small>Patient dashboard</small></span><span className="ui-menu">···</span></div><div className="ui-progress"><span>CARE JOURNEY</span><b>On track</b><i><em /></i></div><div className="ui-doctor"><span className="doctor-icon">✚</span><span>Care team<small>Patient + doctor connected</small></span><span className="connected">● CONNECTED</span></div></div><span className="project-orbit" /></div><div className="project-details"><div className="project-meta"><span>HEALTHCARE · STUDENT PROJECT</span><span>01</span></div><h3>Mero Swasthya</h3><p>A patient care tracking concept designed to bring patients and doctors closer together. The goal is an all-in-one place to follow a patient’s journey and make care coordination feel clearer.</p><div className="project-tags"><span>Patient care</span><span>Care coordination</span><span>Digital health</span></div><a className="text-link" href="#contact">Let’s talk about it <Arrow diagonal /></a></div></article></section>

      <Architecture />

      <section className="certifications-section wrap" id="certifications"><div className="section-heading"><div><p className="eyebrow">LEARNING IN THE CLOUD</p><h2>AWS certificates.<br /><span>Curiosity, documented.</span></h2></div><p className="section-intro">A few milestones from my ongoing journey into cloud computing and Amazon Web Services.</p></div><div className="certificate-grid">{[
        { number: "01", title: "AWS Certificate", href: "https://drive.google.com/file/d/1KwshKM3XzqwGjp2c74ZDYlISFL2HfZRQ/view?usp=sharing" },
        { number: "02", title: "AWS Certificate", href: "https://drive.google.com/file/d/17KZfJPa6SwtJnQLk77gQsNicQUVQmYJE/view?usp=sharing" },
        { number: "03", title: "AWS Certificate", href: "https://drive.google.com/file/d/17wKNFMHf_yQeZgv0LTFQNVLJECpjV8Bf/view?usp=sharing" },
      ].map((certificate) => <a className="certificate-card" href={certificate.href} target="_blank" rel="noreferrer" key={certificate.number}><span className="certificate-number">{certificate.number} / AWS</span><span className="certificate-seal" aria-hidden="true">aws<span>✦</span></span><span className="certificate-title">{certificate.title}</span><span className="certificate-detail">Amazon Web Services · Certificate of completion</span><span className="certificate-link">View certificate <Arrow diagonal /></span></a>)}</div></section>

      <section className="contact-wrap wrap" id="contact"><div className="contact-card"><div className="contact-pattern pattern-left" /><div className="contact-pattern pattern-right" /><div className="contact-content"><p className="eyebrow">HAVE A QUESTION OR AN IDEA?</p><h2>Let’s build something<br /><span>worth learning from.</span></h2><p>I’m always happy to connect with curious people, fellow students, and cloud enthusiasts.</p><a className="button button-red" href="mailto:">Say hello <Arrow diagonal /></a></div><div className="contact-aside"><span className="contact-aside-label">CURRENTLY EXPLORING</span><b>AWS &<br />cloud computing</b><span className="aside-arrow">↗</span></div></div></section>

      <footer className="site-footer wrap"><a className="brand" href="#home"><span className="brand-mark">JM<span>.</span></span><span className="brand-copy"><b>Jeeya Maharjan</b><small>Learning out loud.</small></span></a><span className="footer-location">MEHPI, KATHMANDU · NEPAL</span><span className="footer-copy">© 2025 Jeeya Maharjan. Made with curiosity.</span><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
