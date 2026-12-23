import { useEffect, useState } from 'react'
import KineticGrid from './components/bg.tsx'
import SculptureHero from './components/liquid-sculpture-hero.tsx'
import { LiquidGlassNavbar } from './components/LiquidGlassNavbar.tsx'
import FloatingDock from './components/floating-dock.tsx'
import { Marquee } from './components/marquee.tsx'
import { TextReveal } from './components/cascade-text.tsx'
import { TextGradientScroll } from './components/text-gradient-scroll.tsx'
import { InteractiveTiltCard } from './components/tilt-card.tsx'
import SplitText from './components/splittext.tsx'
import TargetCursor from './components/targetcursor.tsx'
import SpecularButton from './components/SpecularButton.tsx'
import LogoLoop from './components/logoloop.tsx'
import ScrollStack, { ScrollStackItem } from './components/ScrollStack.tsx'
import SpotlightCard from './components/spotlight-card.tsx'
import Timeline from './components/timeline.tsx'
import TimelineMobile from './components/timeline-mobile.tsx'
import CertificationsMobile from './components/certifications-mobile.tsx'
import FlowingMenu from './components/FlowingMenu.tsx'
import BeamBorder from './components/border-beam.tsx'
import Lanyard from './components/Lanyard.tsx'
import { MacbookExperience } from './components/macbook-experience.tsx'
import { WorksWheel } from './components/works-wheel.tsx'
import BounceCards from './components/BounceCards.tsx'
import HalftoneWordmarkFooter from './components/hatftone-wordmark-footer.tsx'
import GradualBlur from './components/GradualBlur.tsx'
import aboutImage from './components/assest/about-side-image.png'
import studioPortrait from './components/assest/Studio Portrait of a Bearded Man.png'
import stagePortrait from './components/assest/Confident South Asian Portrait on Stage.png'
import fleetraLogo from './components/assest/fleetralogo.png'
import avariceLogo from './components/assest/avarice_logo_png.png'
import mernCert from './components/assest/Mern.png'
import advancedPythonCert from './components/assest/Advance_Python.png'
import networkingCert from './components/assest/Networking_Basics.png'
import {
  IconHome,
  IconUser,
  IconCode,
  IconBriefcase,
  IconSchool,
  IconFolder,
  IconCertificate,
  IconTool,
  IconMail,
  IconSparkles,
} from '@tabler/icons-react'
import {
  Code,
  Layers,
  Palette,
  Sparkles,
  Box,
  GitBranch,
  FileText,
  Database,
  Network,
  Shield,
  TestTube,
  PenTool,
  Rocket,
  TrainFront,
} from 'lucide-react'
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiPhp,
  SiGo,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiDjango,
  SiFlask,
  SiFastapi,
  SiSpringboot,
  SiTailwindcss,
  SiMui,
  SiRedux,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiGraphql,
  SiDocker,
  SiKubernetes,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiFigma,
  SiStorybook,
  SiPostman,
  SiVitest,
  SiPytest,
} from 'react-icons/si'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Who I Am', href: '#about' },
  { label: 'Tech Arsenal', href: '#skill' },
  { label: 'Things I Built', href: '#projects' },
  { label: 'Degree Dungeon', href: '#education' },
  { label: 'Beyond Code', href: '#soft-skills' },
  { label: 'Work Chronicles', href: '#experience' },
  { label: 'Trophy Shelf', href: '#certification' },
]

const dockItems = [
  { title: 'Home', icon: <IconHome className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#home' },
  { title: 'Who I Am', icon: <IconUser className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#about' },
  { title: 'Tech Arsenal', icon: <IconCode className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#skill' },
  { title: 'Things I Built', icon: <IconFolder className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#projects' },
  { title: 'Flexbox', icon: <FileText className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '/blog' },
  { title: 'Degree Dungeon', icon: <IconSchool className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#education' },
  { title: 'Beyond Code', icon: <IconSparkles className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#soft-skills' },
  { title: 'Work Chronicles', icon: <IconBriefcase className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#experience' },
  { title: 'Trophy Shelf', icon: <IconCertificate className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '#certification' },
  { title: 'Contact', icon: <IconMail className="h-full w-full text-neutral-600 dark:text-neutral-400" />, href: '/contact' },
]

// Footer link columns — internal anchors glide with Lenis (main.jsx listens for
// `a[href^="#"]`); the rest open the real profile / inbox.
const footerColumns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Who I Am', href: '#about' },
      { label: 'Tech Arsenal', href: '#skill' },
      { label: 'Things I Built', href: '#projects' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Flexbox', href: '/blog' },
      { label: 'Degree Dungeon', href: '#education' },
      { label: 'Work Chronicles', href: '#experience' },
      { label: 'Trophy Shelf', href: '#certification' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'GitHub', href: 'https://github.com/ramdas-5' },
      { label: 'LinkedIn', href: '//linkedin.com/in/dev-ramdas-' },
      { label: 'Email', href: 'mailto:ramdashembram05@gmail.com' },
    ],
  },
]

const skillsRowOne = ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite']
const skillsRowTwo = ['Node.js', 'Git', 'Python', 'SQL', 'MongoDB', 'Figma', 'REST APIs', 'Redux']

const skillCategories = [
  {
    id: 'core-languages',
    title: 'Core Languages',
    icon: <Code />,
    theme: 'info',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Python', 'Java', 'PHP', 'Go'],
  },
  {
    id: 'frameworks-runtime',
    title: 'Frameworks & Runtime',
    icon: <Layers />,
    theme: 'secondary',
    skills: ['React', 'Next.js', 'Vite', 'Node.js', 'Express.js', 'NestJS', 'Django', 'Flask', 'FastAPI', 'Spring Boot'],
  },
  {
    id: 'css-ui-libraries',
    title: 'CSS & UI Libraries',
    icon: <Palette />,
    theme: 'accent',
    skills: ['Tailwind CSS', 'Bootstrap', 'shadcn/ui', 'Material UI (MUI)'],
  },
  {
    id: 'animation-motion',
    title: 'Animation & Motion',
    icon: <Sparkles />,
    theme: 'warning',
    skills: ['Framer', 'Motion', 'GSAP'],
  },
  {
    id: 'graphics-visualization',
    title: 'Graphics & Visualization',
    icon: <Box />,
    theme: 'primary',
    skills: ['Three.js', 'WebGL', 'Canvas API', 'D3.js'],
  },
  {
    id: 'state-management',
    title: 'State Management',
    icon: <GitBranch />,
    theme: 'danger',
    skills: ['Redux Toolkit', 'Zustand'],
  },
  {
    id: 'forms-data',
    title: 'Forms & Data Handling',
    icon: <FileText />,
    theme: 'success',
    skills: ['React Hook Form', 'SQLAlchemy', 'Django ORM'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: <Database />,
    theme: 'info',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'apis-communication',
    title: 'APIs & Communication',
    icon: <Network />,
    theme: 'secondary',
    skills: ['REST API', 'GraphQL', 'WebSockets'],
  },
  {
    id: 'auth-security',
    title: 'Authentication & Security',
    icon: <Shield />,
    theme: 'neutral',
    skills: ['JWT', 'OAuth 2.0'],
  },
  {
    id: 'testing-api-tools',
    title: 'Testing & API Tools',
    icon: <TestTube />,
    theme: 'success',
    skills: ['Vitest', 'Postman', 'Pytest'],
  },
  {
    id: 'design-dev-tools',
    title: 'Design & Development Tools',
    icon: <PenTool />,
    theme: 'accent',
    skills: ['Figma', 'Storybook'],
  },
  {
    id: 'devops-deployment',
    title: 'DevOps & Deployment',
    icon: <Rocket />,
    theme: 'warning',
    skills: ['Docker', 'Kubernetes', 'Git', 'GitHub', 'GitHub Actions'],
  },
]

const stackLogos = [
  { node: <SiHtml5 />, title: 'HTML5', href: 'https://developer.mozilla.org/docs/Web/HTML', hoverColor: '#FF6B45' },
  { node: <SiCss />, title: 'CSS3', href: 'https://developer.mozilla.org/docs/Web/CSS', hoverColor: '#5AA9E6' },
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/docs/Web/JavaScript', hoverColor: '#F7DF1E' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org', hoverColor: '#5B9EF5' },
  { node: <SiPython />, title: 'Python', href: 'https://www.python.org', hoverColor: '#4B8BBE' },
  { node: <SiPhp />, title: 'PHP', href: 'https://www.php.net', hoverColor: '#A6AEE0' },
  { node: <SiGo />, title: 'Go', href: 'https://go.dev', hoverColor: '#00ADD8' },
  { node: <SiReact />, title: 'React', href: 'https://react.dev', hoverColor: '#61DAFB' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org', hoverColor: '#5FA04E' },
  { node: <SiExpress />, title: 'Express.js', href: 'https://expressjs.com' },
  { node: <SiNestjs />, title: 'NestJS', href: 'https://nestjs.com', hoverColor: '#E0234E' },
  { node: <SiDjango />, title: 'Django', href: 'https://www.djangoproject.com', hoverColor: '#44B78B' },
  { node: <SiFlask />, title: 'Flask', href: 'https://flask.palletsprojects.com' },
  { node: <SiFastapi />, title: 'FastAPI', href: 'https://fastapi.tiangolo.com', hoverColor: '#2DD4C4' },
  { node: <SiSpringboot />, title: 'Spring Boot', href: 'https://spring.io/projects/spring-boot', hoverColor: '#6DB33F' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com', hoverColor: '#06B6D4' },
  { node: <SiMui />, title: 'Material UI', href: 'https://mui.com', hoverColor: '#3D9BFF' },
  { node: <SiRedux />, title: 'Redux Toolkit', href: 'https://redux.js.org', hoverColor: '#A97BE0' },
  { node: <SiPostgresql />, title: 'PostgreSQL', href: 'https://www.postgresql.org', hoverColor: '#6E8DF5' },
  { node: <SiMysql />, title: 'MySQL', href: 'https://www.mysql.com', hoverColor: '#6EA3D6' },
  { node: <SiMongodb />, title: 'MongoDB', href: 'https://www.mongodb.com', hoverColor: '#47A248' },
  { node: <SiSqlite />, title: 'SQLite', href: 'https://sqlite.org', hoverColor: '#3D9BE9' },
  { node: <SiGraphql />, title: 'GraphQL', href: 'https://graphql.org', hoverColor: '#FF3FA4' },
  { node: <SiDocker />, title: 'Docker', href: 'https://www.docker.com', hoverColor: '#2496ED' },
  { node: <SiKubernetes />, title: 'Kubernetes', href: 'https://kubernetes.io', hoverColor: '#5C7CFA' },
  { node: <SiGit />, title: 'Git', href: 'https://git-scm.com', hoverColor: '#F05032' },
  { node: <SiGithub />, title: 'GitHub', href: 'https://github.com' },
  { node: <SiGithubactions />, title: 'GitHub Actions', href: 'https://github.com/features/actions' },
  { node: <SiFigma />, title: 'Figma', href: 'https://www.figma.com', hoverColor: '#F24E1E' },
  { node: <SiStorybook />, title: 'Storybook', href: 'https://storybook.js.org', hoverColor: '#FF4785' },
  { node: <SiPostman />, title: 'Postman', href: 'https://www.postman.com', hoverColor: '#FF6C37' },
  { node: <SiVitest />, title: 'Vitest', href: 'https://vitest.dev', hoverColor: '#A3E635' },
  { node: <SiPytest />, title: 'Pytest', href: 'https://pytest.org', hoverColor: '#38BDF8' },
]

const projects = [
  {
    title: 'Railvyn',
    subtitle: 'Every journey. Precisely placed.',
    description:
      'A database-first, journey-aware railway seat allocation system built with Next.js and PostgreSQL. It sells a berth for exactly the leg you travel, releases it the moment you alight, and protects every allocation with PostgreSQL segment claims — so a seat can be resold on adjacent legs but never double-booked on the same stretch.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Better Auth', 'Tailwind CSS'],
    accent: '#2dd4bf',
    icon: <TrainFront size={64} strokeWidth={1.5} />,
    links: [
      { label: 'Live', href: 'https://railvyn.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/ramdas-5/railvyn' },
    ],
  },
  {
    title: 'Avarice 2.0',
    subtitle: 'Banking Management System',
    description:
      'A production-oriented, role-aware banking console built with FastAPI, async SQLAlchemy, PostgreSQL and React. Covers accounts, deposits, withdrawals, transfers, approvals, reversals, loans, cards, term deposits, analytics and audit logs — with an immutable ledger, Decimal money precision and enforced RBAC.',
    tags: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'SQLAlchemy', 'Tailwind CSS'],
    accent: '#f37021',
    image: avariceLogo,
    imageFit: 'contain',
    links: [
      { label: 'Live', href: 'https://avarice-six.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/ramdas-5/Avarice' },
    ],
  },
  {
    title: 'Fleetra',
    subtitle: 'Smart Bus & Transport Management System',
    description:
      'A professional transport operations platform built with pure PHP, MySQL, Bootstrap 5 and vanilla JavaScript. No frameworks, no build step — it runs directly on XAMPP.',
    tags: ['PHP', 'MySQL', 'Bootstrap 5', 'JavaScript'],
    accent: '#4da3ff',
    image: fleetraLogo,
    imageFit: 'contain',
    links: [
      { label: 'Live', href: 'https://fleetra.xo.je' },
      { label: 'GitHub', href: 'https://github.com/ramdas-5/Fleetra' },
    ],
  },
]

const educationTimeline = [
  {
    id: 'secondary-2022',
    year: '2022',
    label: '2022 - 2023',
    content:
      'Secondary Education at Monirampore Swami Mahadevananda Vidyatan, Monirampore — 58.42%',
  },
  {
    id: 'diploma-2023',
    year: '2023',
    label: '2023 - 2026',
    content:
      'Diploma in Computer Science & Technology at Kingston Polytechnic College, Barasat — OGPA 8',
  },
  {
    id: 'btech-2026',
    year: '2026',
    label: '2026 - Present',
    content: 'B.Tech in Computer Science & Engineering at Brainware University',
  },
]

const softSkills = [
  'Adaptability',
  'Leadership',
  'Time Management',
  'Problem Solving',
  'Effective Communication',
]

const softSkillItems = softSkills.map(skill => ({ text: skill, marquee: skill }))

const experiences = [
  {
    id: 'data-annotator',
    role: 'Data Annotator',
    type: 'Full-time',
    company: 'Pripton Innovation',
    points: [
      'Analyzed & labeled data sets for AI model training, ensuring strict adherence to guidelines.',
      'Maintained high accuracy and consistency in data annotation for quality assurance.',
      'Collaborated with team members to manage workflow and meet project deadlines.',
      'Contributed to systematic documentation and reporting of data quality metrics.',
    ],
  },
]

const certifications = [
  { title: 'Mern Stack', image: mernCert },
  { title: 'Advanced Python', image: advancedPythonCert },
  { title: 'Networking basics', image: networkingCert },
  // Resume cover + link, both pointing at the same Cloudinary file: re-uploading
  // there refreshes the card and the link without a rebuild. It is a portrait
  // page of A4 dropped into a landscape frame, so it asks for `fit: "contain"`
  // (see works-wheel) — `cover` would crop it to a sliver across the middle.
  {
    title: 'Resume',
    image:
      'https://res.cloudinary.com/dxsvgn1al/image/upload/v1772568460/Resume_Ramdas_page-0001_xj7vor.jpg',
    href:
      'https://res.cloudinary.com/dxsvgn1al/image/upload/v1772568460/Resume_Ramdas_page-0001_xj7vor.jpg',
    fit: 'contain',
  },
]

// Track the viewport width so components with fixed pixel layouts (the
// certification BounceCards, the About portrait) can adapt on phones.
function useViewportWidth() {
  const [width, setWidth] = useState(() => (typeof window === 'undefined' ? 1280 : window.innerWidth))
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return width
}

function App() {
  const [activeNavIndex, setActiveNavIndex] = useState(0)
  const viewportWidth = useViewportWidth()
  // Certification cards: fit the fixed 1000px fan layout into small screens.
  const certAvail = Math.max(240, Math.min(1000, viewportWidth - 24))
  const certFit = Math.min(1, certAvail / 1000)
  const certMobile = viewportWidth < 640
  const certCardSize = certMobile
    ? Math.round(Math.min(150, certAvail * 0.36))
    : Math.round(220 * certFit)
  const certSpread = certMobile
    ? Math.round((certAvail - certCardSize) / Math.max(1, certifications.length - 1))
    : Math.round(120 * certFit)
  const certBounce = {
    containerWidth: certAvail,
    containerHeight: certMobile ? Math.max(220, Math.round(certCardSize * 1.8)) : Math.round(500 * certFit),
    cardSize: certCardSize,
    spread: certSpread,
    arc: certMobile ? 12 : Math.round(20 * certFit),
    pushDistance: certMobile ? Math.round(certSpread * 0.8) : Math.round(180 * certFit),
  }

  // Track active section in view.
  // A line at 30% of the viewport decides it: the active item is the last
  // section whose top has crossed that line. Picking the top-most section
  // instead of "whichever intersects" keeps the pill on the section you are
  // reading when the tail of the previous one is still on screen.
  useEffect(() => {
    const sectionIds = ['home', 'about', 'skill', 'projects', 'education', 'soft-skills', 'experience', 'certification']
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.3
      let index = 0

      sectionIds.forEach((id, i) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) index = i
      })

      // A short last section may never reach the line; at the bottom of the
      // page the last item is the one you are looking at.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (atBottom) index = sectionIds.length - 1

      setActiveNavIndex(index)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto flex h-20 max-w-7xl items-center px-6 md:px-10">
          <LiquidGlassNavbar
            embedded
            theme="dark"
            widthClass="max-w-6xl"
            itemsClassName="hidden min-w-0 items-center xl:flex"
            className="[&_ul_a]:px-2.5 [&_ul_a]:text-[13px] [&_ul_a]:whitespace-nowrap [&_ul_li]:shrink-0"
            menuClassName="xl:hidden"
            logoHref="#home"
            activeHref={navItems[activeNavIndex]?.href}
            ctas={[
              { label: 'Flexbox', href: '/blog' },
              { label: 'Contact', href: '/contact' },
            ]}
            logo={
              <span
                className="font-semibold text-[17px] tracking-[-0.02em]"
                style={{ fontFamily: "'Geist', 'Helvetica Neue', Arial, sans-serif" }}
              >
                Ramdas Hembram
              </span>
            }
            items={navItems}
          />
        </div>
      </header>

      <main>
      <KineticGrid>
        <div id="home">
          <SculptureHero
            brand="Ramdas Hembram"
            eyebrow="Welcome"
            headline={'Ramdas Hembram\nportfolio'}
            headlineAccent=""
            techHeadline
            showNav={false}
            /* Dark-only site: the light mode swaps the sculpture to light-palette
               materials (near-black silhouette) while `--sh-bg: transparent`
               keeps the rest dark — it could only ever break the hero. */
            themeToggle={false}
            body=""
            primaryCta={null}
            secondaryCta={null}
            backdropText="ramdas"
            mobileImage={aboutImage}
            mobileImageAlt="Ramdas Hembram"
            theme="dark"
            background="#111110"
            darkBackground="#111110"
            style={{ '--sh-bg': 'transparent' }}
          />
        </div>

      <section className="relative overflow-hidden py-16">
        <Marquee pauseOnHover speed="normal" repeat={viewportWidth < 768 ? 2 : 5}>
          {skillsRowOne.map((skill) => (
            <span
              key={skill}
              className="mx-4 sm:mx-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-2xl sm:text-3xl font-bold tracking-tight text-transparent md:text-4xl lg:text-5xl"
            >
              {skill}
            </span>
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover speed="normal" className="mt-6" repeat={viewportWidth < 768 ? 2 : 5}>
          {skillsRowTwo.map((skill) => (
            <span
              key={skill}
              className="mx-4 sm:mx-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-2xl sm:text-3xl font-bold tracking-tight text-transparent md:text-4xl lg:text-5xl"
            >
              {skill}
            </span>
          ))}
        </Marquee>
        {/* edge fades into the page */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#161618] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#161618] to-transparent" />
      </section>

      <div className="flex justify-center px-6 pt-20 md:pt-28">
        <SplitText
          text="Full Stack Web Dev"
          tag="h3"
          className="about-role-text font-semibold leading-[1.05] text-white"
          splitType="chars"
          effect="rise"
          staggerFrom="center"
          textAlign="center"
          trigger="view"
          hoverEffect="lift"
          delay={45}
          duration={1.1}
        />
      </div>

      <section id="about" className="px-6 py-24 md:pl-24 md:pr-10 md:py-32">
        <div className="flex flex-col items-center gap-12 md:flex-row md:gap-16">
          <div className="flex-1">
            <TextReveal
              text="Who I Am"
              as="h2"
              color="#f1efea"
              fontSize="clamp(1.5rem, 14.5vw, 5rem)"
              className="mb-[clamp(2.5rem,6vw,6rem)]"
            />
            <TextGradientScroll
              text="Detail-oriented Computer Science student with a strong foundation in data accuracy and process management. Experienced in data handling, quality assurance, and systematic documentation from data annotation and fullstack development projects. Possesses excellent communication skills and a keen eye for detail, aiming to contribute to efficient back-office operations while leveraging technical proficiency in modern software tools."
              type={viewportWidth < 768 ? "word" : "letter"}
              textOpacity="soft"
              className="max-w-4xl text-xl leading-relaxed text-gray-200 md:text-2xl"
            />
          </div>

          <div className="hidden md:block cursor-target shrink-0 h-[420px] w-[85vw] max-w-[340px] sm:h-[480px] sm:w-[380px] sm:max-w-none md:h-[520px] md:w-[420px] md:mt-32 max-h-[80vh]" data-cursor-label="About">
            <InteractiveTiltCard
              image={{ src: aboutImage, alt: 'Ramdas Hembram' }}
            />
          </div>
        </div>
      </section>

      <section id="skill" className="px-6 py-24 md:pl-24 md:pr-10 md:py-32">
        <span id="skills" className="sr-only" />
        <TextReveal
          text="Tech Arsenal"
          as="h2"
          color="#f1efea"
          fontSize="clamp(1.5rem, 10.5vw, 5rem)"
          className="mb-14"
        />
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ id, title, icon, skills }) => (
            <SpecularButton
              key={id}
              size="sm"
              radius={16}
              tint="#ffffff"
              tintOpacity={0.05}
              blur={8}
              textColor="#f1efea"
              lineColor="#ffffff"
              baseColor="#8b8b8b"
              useWebGL={false}
              role="article"
              tabIndex={-1}
              className="cursor-target h-full w-full [&>span:last-child]:h-full [&>span:last-child]:w-full"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                justifyContent: 'flex-start',
                padding: '1rem',
                textAlign: 'left',
                whiteSpace: 'normal',
                background: 'rgba(18, 17, 24, 0.55)',
              }}
            >
              <span className="flex h-full w-full flex-col justify-between gap-4 sm:gap-5">
                <span className="flex items-start justify-between gap-3">
                  <span className="flex max-w-[80%] flex-col items-start gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="text-xl sm:text-2xl md:text-3xl font-semibold leading-[1.1] tracking-tight text-white">
                      {title}
                    </span>
                  </span>
                  <span className="text-xl sm:text-2xl md:text-3xl text-white/90 [&_svg]:h-6 sm:[&_svg]:h-7 sm:[&_svg]:w-7">
                    {icon}
                  </span>
                </span>

                <span className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm sm:text-base font-semibold leading-tight tracking-wide text-white/90 sm:backdrop-blur-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </span>
              </span>
            </SpecularButton>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-14 text-white [&_svg]:drop-shadow-[0_1px_10px_rgba(255,255,255,0.18)] max-md:[&_svg]:drop-shadow-none">
        <LogoLoop
          logos={stackLogos}
          speed={viewportWidth < 768 ? 0 : 100}
          direction="left"
          logoHeight={44}
          gap={52}
          pauseOnHover
          hoverSpeed={0}
          scaleOnHover
          ariaLabel="Technologies I work with"
          style={{
            '--logoloop-logoHeight': '44px',
            '--logoloop-gap': '52px',
          }}
          className="[--logoloop-logoHeight:44px] [--logoloop-gap:52px] sm:[--logoloop-logoHeight:36px] sm:[--logoloop-gap:40px] md:[--logoloop-logoHeight:44px] md:[--logoloop-gap:52px]"
        />
      </section>

    </KineticGrid>

    {/* Projects uses ScrollStack: its cards pin with `position: sticky`, which
        KineticGrid's `overflow-hidden` wrapper would silently break — so the
        section lives at root level with `relative z-10` (paints above the fixed
        canvas, grid dots still visible behind it). Cards are grayscale until
        the pointer spotlight (ChromaGrid's reveal) brings back color. */}
    <section id="projects" className="relative z-10 py-24 md:py-32">
      <div className="px-6 md:pl-24 md:pr-10">
        <TextReveal
          text="Things I Built"
          as="h2"
          color="#f1efea"
          fontSize="clamp(1.5rem, 9vw, 5rem)"
          className="mb-14"
        />
      </div>
      <ScrollStack
        useWindowScroll
        smoothScroll={false}
        stackPosition="12%"
        itemDistance={100}
        itemStackDistance={24}
        dimAmount={0.35}
      >
        {projects.map(project => (
          <ScrollStackItem
            key={project.title}
            style={{
              height: 'auto',
              minHeight: 320,
              padding: 0,
              background: 'transparent',
              boxShadow: 'none',
              color: '#f1efea',
            }}
            className="sm:min-h-[280px] md:min-h-[320px]"
          >
            <SpotlightCard item={project} />
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>

    {/* Education lives outside KineticGrid: its `overflow-hidden` wrapper would
        break the timeline's `position: sticky` pinning. `relative z-10` keeps
        it above the fixed kinetic canvas so the grid dots still show through. */}
    <section id="education" className="relative z-10 py-24 md:py-32">
      <div className="px-6 md:pl-24 md:pr-10">
        <TextReveal
          text="Degree Dungeon"
          as="h2"
          color="#f1efea"
          fontSize="clamp(1.5rem, 9vw, 5rem)"
          className="mb-14"
        />
      </div>
      {viewportWidth < 768 ? (
        <TimelineMobile
          items={educationTimeline}
          title="Academic Journey"
          periodLabel="2022 — Present"
          textColor="#f1efea"
          mutedTextColor="rgba(241, 239, 234, 0.55)"
          activeColor="#ff8a3d"
          imageUrl={stagePortrait}
          imageAlt="Ramdas Hembram"
        />
      ) : (
        <Timeline
          items={educationTimeline}
          title="Academic Journey"
          periodLabel="2022 — Present"
          textColor="#f1efea"
          mutedTextColor="rgba(241, 239, 234, 0.55)"
          backgroundColor="transparent"
          imageUrl={stagePortrait}
          imageAlt="Ramdas Hembram"
        />
      )}
    </section>

    {/* Soft Skills — TextReveal heading + FlowingMenu marquee list. Lives at
        root level with `relative z-10` like the neighbouring sections, so the
        fixed kinetic canvas still shows through behind it. The menu needs an
        explicit height: its rows split the container with `flex-1`. */}
    <section id="soft-skills" className="relative z-10 py-24 md:py-32">
      <div className="px-6 md:pl-24 md:pr-10">
        <TextReveal
          text="Beyond Code"
          as="h2"
          color="#f1efea"
          fontSize="clamp(1.5rem, 11.5vw, 5rem)"
          className="mb-14"
        />
      </div>
      {/* Full-bleed menu: rows and the hover marquee band span the whole
          viewport so the white scroll effect starts at both screen edges.
          Labels stay centred because the row is a centred flex container. */}
      <div
        className="soft-skills-menu relative w-full overflow-hidden"
        style={{ height: 'clamp(240px, calc(110vw - 90px), 500px)' }}
      >
        <FlowingMenu
          items={softSkillItems}
          speed={70}
          direction="left"
          followCursor={0.4}
          duration={0.55}
          stretch={0.6}
          magnet={0.25}
          textColor="#f1efea"
          bgColor="transparent"
          marqueeBgColor="#f1efea"
          marqueeTextColor="#120F17"
          borderColor="rgba(255,255,255,0.14)"
          dividers
          align="center"
          intro
          ariaLabel="Soft skills"
        />
      </div>
    </section>

    {/* Professional Experience — a large Macbook seen FROM ABOVE (true-3D
        top view: camera pitched ~70°, keyboard deck nearly facing the viewer
        and dominating the frame, screen at the far edge tilted away;
        normally open at 110°; macbook-experience.tsx, viewport-fit scaled,
        keyboard deck reused from macbook-scroll.tsx).
        Scroll timeline: entry hold (card exactly on the screen — same box,
        same tilt, macbook still) → ONE shared window where the card tilts
        world-straight + zooms 1.25× WHILE the laptop rises up and out (its
        scroll stops exactly when the card is straight) → the card alone
        until the sticky releases. The card is a sibling of the exiting
        subtree, so the rise never drags it along. */}
    {/* TextReveal renders a single nowrap line (NBSP spaces, 1em mask), so the
        fontSize clamp is load-bearing: at a fixed 5rem this heading is 1128px
        wide and forced the whole page — hero included — into sideways scroll
        on any window narrower than ~1265px. */}
    <section id="experience" className="relative z-10 px-6 py-24 md:pl-24 md:pr-10 md:py-32">
      <TextReveal
        text="Work Chronicles"
        as="h2"
        color="#f1efea"
        fontSize="clamp(1.15rem, 8.4vw, 5rem)"
        className="mb-14"
      />
      <MacbookExperience>
        {experiences.map(exp => (
          /* borderRadius={8} + h-full: the card docks onto the macbook screen,
             so its beam and box must match the display's size and rounded-lg
             corners exactly. Layout is forced horizontal (the screen is
             landscape); the lanyard hides below sm to keep the row readable. */
          <BeamBorder key={exp.id} theme="dark" colorVariant="sunset" borderRadius={8} className="h-full" active={viewportWidth >= 768}>
            <article
              className="cursor-target h-full rounded-lg p-6 md:p-8"
              style={{
                background: 'linear-gradient(180deg, #3a3644 0%, #27242f 100%)',
                boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.07)',
                color: '#f1efea',
              }}
            >
              <div className="flex h-full flex-row items-stretch gap-6 md:gap-8">
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <header className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-[20px] leading-tight font-semibold tracking-[-0.01em] md:text-[22px]">
                      {exp.role}
                    </h3>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        color: '#f1efea',
                        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      {exp.type}
                    </span>
                    <span className="ml-auto text-[13px]" style={{ color: 'rgba(241, 239, 234, 0.65)' }}>
                      {exp.company}
                    </span>
                  </header>
                  <ul className="flex flex-col gap-2">
                    {exp.points.map(point => (
                      <li
                        key={point}
                        className="flex gap-3 text-[13px] leading-relaxed"
                        style={{ color: 'rgba(241, 239, 234, 0.7)' }}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: '#ff8a3d' }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Draggable ID-badge lanyard — no front/back images, so the card
                    face stays plain (the ReactBits logo/text only ever lived in
                    the component's demo props). Hidden below sm so the text keeps
                    the whole screen-width card on phones. */}
                <div className="relative hidden h-full shrink-0 sm:block sm:w-[160px] md:w-[190px] lg:w-[210px]">
                  {viewportWidth >= 640 && (
                  <Lanyard
                    frontImage={studioPortrait}
                    backImage={studioPortrait}
                    imageFit="cover"
                    cardColor="#f1efea"
                    orientation="portrait"
                    finish="glossy"
                    size={0.62}
                    anchor="center"
                    strapLength={0.5}
                    strapColor="#1a1a1e"
                    strapWidth={0.65}
                    metal="gold"
                    interactive
                    intro
                  />
                  )}
                </div>
              </div>
            </article>
          </BeamBorder>
        ))}
      </MacbookExperience>
    </section>

    {/* Certification & Resume — TextReveal heading + BounceCards. The cards
        animate in with a springy bounce and respond to hover. `h-[70vh]` gives
        the cards room to spread out. */}
    <section id="certification" className="relative z-10 py-24 md:py-32">
      <span id="certifications" className="sr-only" />
      <div className="px-6 md:pl-24 md:pr-10">
        <TextReveal
          text="Trophy Shelf"
          as="h2"
          color="#f1efea"
          fontSize="clamp(1.15rem, 10.5vw, 5rem)"
          className="mb-14"
        />
      </div>
      {certMobile ? (
        <CertificationsMobile items={certifications} />
      ) : (
        <div className="flex items-center justify-center w-full">
          <BounceCards
            images={certifications.map(c => ({ src: c.image, title: c.title }))}
            containerWidth={certBounce.containerWidth}
            containerHeight={certBounce.containerHeight}
            cardSize={certBounce.cardSize}
            spread={certBounce.spread}
            rotation={12}
            arc={certBounce.arc}
            pushDistance={certBounce.pushDistance}
            hoverScale={1.08}
            bounciness={0.7}
            animationDelay={0.3}
            animationStagger={0.08}
            borderWidth={4}
            borderColor="#ffffff"
            radius={20}
            shadow
            enableHover
            className="w-full max-w-[1000px] sm:max-w-[900px] md:max-w-[1000px]"
          />
        </div>
      )}
    </section>

    {/* Contact lives on its own page (/contact) now; the navbar Blog/Contact
        buttons and the footer link route there. */}

    {/* Footer — halftone wordmark (hatftone-wordmark-footer.tsx): the name set
        enormous and cropped by the bottom edge, printed as a field of dots
        that part around the pointer and warm in orange. Real anchors sit above
        it, and `relative z-10` keeps it above the fixed kinetic canvas, like
        the neighbouring sections. */}
    <HalftoneWordmarkFooter
      className="relative z-10"
      wordmark="ramdas"
      label="Ramdas Hembram"
      meta="©2026 · Kolkata, India"
      columns={footerColumns}
      preset="night"
      palette={{ background: 'transparent', ink: '#f1efea', warm: '#e9762b' }}
      fontFamily="'Geist', 'Helvetica Neue', Arial, sans-serif"
      fontWeight={800}
      height="clamp(440px, 62vh, 640px)"
      dotGap={6}
      radius={90}
      crop={0.22}
      grain={0.5}
      backToTop
      interactive
    />

    {/* Fixed UI at root level, OUTSIDE <main>: it's chrome, not content — and
        staying root-level keeps KineticGrid's `z-10` stacking context from
        trapping it (later sections would steal its pointer events otherwise). */}
    <TargetCursor
      targetSelector="a, button, label, [role='button'], .cursor-target"
      spinDuration={2}
      hoverDuration={0.2}
      size={36}
      cornerSize={12}
      thickness={3}
      padding={6}
      dotSize={4}
      cursorColor="#ffffff"
      cursorColorOnTarget="#ffffff"
      /* Normal blending, not "difference": inverted dots lose all contrast
         over the hero's mid-tone sculpture and read as a missing cursor. The
         reticle carries its own dark halo so it still shows on light areas. */
      blendMode="normal"
      parallaxOn
      matchRadius
      showLabel
      clickEffect
      hideDefaultCursor
    />
    <GradualBlur
      position="top"
      target="page"
      height="5.5rem"
      strength={2}
      layers={6}
      curve="ease-out"
      exponential
      zIndex={45}
      tint="rgba(17, 17, 16, 0.4)"
      autoHide
    />
    <GradualBlur
      position="bottom"
      target="page"
      height="7.5rem"
      strength={2.5}
      layers={8}
      curve="ease-out"
      exponential
      zIndex={40}
      tint="rgba(17, 17, 16, 0.6)"
      autoHide
    />
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <FloatingDock items={dockItems} />
    </div>
    </main>
    </>
  )
}

export default App
