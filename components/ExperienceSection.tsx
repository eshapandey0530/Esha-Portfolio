"use client"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, GraduationCap, Bot } from "lucide-react"
import ReleaseTimeline, { type TimelineEntry } from "@/components/ui/release-time-line"

const timelineEntries: TimelineEntry[] = [
  {
    icon: GraduationCap,
    title: "Graduate Teaching Assistant",
    subtitle: "NYU Stern · Sep 2025 – May 2026",
    logo: "/stern.jpeg",
    description:
      "Supporting graduate and undergraduate coursework at NYU Stern School of Business. Mentoring students through complex information systems concepts and data analysis, and providing feedback on assignments using tools like Excel, R, and Python.",
    items: [
      "Facilitate weekly discussion sections for IS courses",
      "Mentor graduate and undergraduate students on coursework, projects, and career guidance",
      "Use Excel, R, and Python to support assignments and guide analytical problem-solving",
      "Collaborate with faculty to develop course materials",
    ],
  },
  {
    icon: Bot,
    title: "AI Product Engineer",
    subtitle: "Sentari · Jun 2025 – Aug 2025",
    logo: "/sentari.jpeg",
    description:
      "Built and deployed a production AI voice-journaling system integrating speech-to-text, LLM reasoning, emotion classification, and personalized responses.",
    items: [
      "Built & deployed a production AI voice-journaling system integrating speech-to-text, LLM reasoning, emotion classification & personalized responses",
      "Designed memory-aware agentic workflows for emotion analysis, summarization & adaptive prompting, incorporating safety logic for emotionally sensitive interactions",
      "Owned product development from user research & PRDs to feature specifications, technical implementation & launch, collaborating with engineering and design teams",
      "Proposed & led development of an Emotion Calendar to visualize emotional trends, translating user insights into product requirements and AI-powered features",
      "Implemented AI evaluation frameworks & feedback loops to improve response reliability, leveraging usability feedback and product metrics across 500+ users to guide iteration",
    ],
  },
  {
    icon: Briefcase,
    title: "Software Engineer",
    subtitle: "Infosys · Aug 2022 – Jul 2024",
    logo: "https://static.vecteezy.com/system/resources/previews/020/336/451/non_2x/infosys-logo-infosys-icon-free-free-vector.jpg",
    description:
      "Designed and owned enterprise-grade systems at Infosys, delivering scalable full-stack solutions used by 1,000+ users across finance and document management workflows.",
    items: [
      "Designed and owned system architecture for a web-based enterprise application used by 1,000+ users, improving operational efficiency across internal finance workflows",
      "Built an end-to-end document ingestion pipeline (TypeScript UI → REST APIs → JSON/XML data validation → microservices), for scalable and reliable data processing",
      "Optimized RESTful APIs and backend services, reducing document processing latency by 30%",
      "Implemented role-based access control (RBAC) and workflow validation logic, strengthening authorization controls and data integrity across enterprise workflows",
      "Led frontend-backend integration and production debugging, resolving API mismatches and reducing issues by 40%",
      "Facilitated feature-flag based system migration through CI/CD pipelines, enabling zero-downtime deployment & improving performance by 50%",
    ],
  },
  {
    icon: Briefcase,
    title: "Software Engineer Intern",
    subtitle: "Infosys · Jun 2021 – May 2022",
    logo: "https://static.vecteezy.com/system/resources/previews/020/336/451/non_2x/infosys-logo-infosys-icon-free-free-vector.jpg",
    description:
      "Developed frontend components and integrated REST APIs for enterprise finance workflows in a remote Agile setting.",
    items: [
      "Developed Angular & JavaScript frontend components for enterprise finance workflows, improving usability & interaction",
      "Integrated REST APIs with Spring Boot services, building dynamic forms with input validation & data handling",
      "Debugged UI/API integration issues & contributed to feature development, testing, & deployment in an Agile setting",
    ],
  },
]

export default function ExperienceSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="experience" className="relative bg-[#070b13] py-24 px-6 md:px-16 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-6xl mx-auto"
      >
        <div className="mb-14">
          <p className="text-sm uppercase tracking-[0.3em] text-purple-400 font-medium mb-3">Work Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Where I&apos;ve Worked</h2>
        </div>

        {/* Timeline — all screen sizes */}
        <ReleaseTimeline entries={timelineEntries} />
      </motion.div>
    </section>
  )
}
