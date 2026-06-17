import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, ExternalLink, Github, Linkedin } from "lucide-react";

export default function Home() {
  const heroImage = "https://d2xsxph8kpxj0f.cloudfront.net/310519663748600544/goERH7YBjYxyxmh66p5ZYy/hero-bg-ee8Zi9gMoqGsvNnmgFZyWB.webp";
  const logo = "https://d2xsxph8kpxj0f.cloudfront.net/310519663748600544/goERH7YBjYxyxmh66p5ZYy/logo-d7ZH3NACtHaFSskbTDZ3hf.webp";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Rounak Singh" className="w-8 h-8" />
            <span className="text-lg font-bold text-foreground">Rounak Singh</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Skills</a>
            <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Projects</a>
            <a href="#experience" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Experience</a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('${heroImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />

        <div className="container relative z-20 flex flex-col items-start justify-center min-h-[600px]">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-mono text-accent">Cybersecurity Engineer</span>
            </div>

            <h1 className="section-title mb-6 text-white">
              Building Secure Systems That Scale
            </h1>

            <p className="text-lg text-slate-200 mb-8 max-w-xl leading-relaxed">
              B.Tech Cybersecurity student at Manipal University Jaipur. Passionate about network security, software development, and exploring AI/Generative AI. Currently leading Cyber Space Club initiatives.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                className="bg-accent hover:bg-accent/90 text-background"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10"
              >
                View Resume
              </Button>
            </div>

            <div className="flex gap-6 mt-12">
              <a href="mailto:Rounak1700@gmail.com" className="text-muted-foreground hover:text-accent transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card/50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">About Me</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm a second-year Computer Science student specializing in Cybersecurity with a solid foundation in networking concepts, software development, and secure system design.
                </p>
                <p>
                  I have hands-on experience building Java applications, working with databases, and understanding network-layer security. I'm actively exploring AI and Generative AI concepts as part of my self-learning journey.
                </p>
                <p>
                  Currently serving as Senior Coordinator at Cyber Space Club, MUJ, where I organize national-level hackathons and cybersecurity awareness sessions for students across campus.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <Card className="p-6 bg-background border-border hover:border-accent transition-colors">
                <h3 className="font-semibold mb-2">Education</h3>
                <p className="text-sm text-muted-foreground">B.Tech CSE (Cybersecurity)</p>
                <p className="text-sm text-accent">Manipal University Jaipur • Aug 2024</p>
                <p className="text-xs text-muted-foreground mt-2">GPA: 7.5/10</p>
              </Card>

              <Card className="p-6 bg-background border-border hover:border-accent transition-colors">
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-sm text-muted-foreground">New Delhi, India</p>
              </Card>

              <Card className="p-6 bg-background border-border hover:border-accent transition-colors">
                <h3 className="font-semibold mb-2">Contact</h3>
                <p className="text-sm text-muted-foreground">+91 8957936939</p>
                <p className="text-sm text-accent">Rounak1700@gmail.com</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container">
          <h2 className="section-title mb-12">Skills & Expertise</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-6 text-accent">Technical Skills</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-sm text-muted-foreground mb-2">Languages & Databases</p>
                  <div className="flex flex-wrap gap-2">
                    {["Java", "SQL", "NoSQL", "Python"].map((skill) => (
                      <Badge key={skill} variant="outline" className="border-accent text-accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-sm text-muted-foreground mb-2">Security & Networking</p>
                  <div className="flex flex-wrap gap-2">
                    {["Network Security", "Digital Forensics", "CTF", "NIST Guidelines"].map((skill) => (
                      <Badge key={skill} variant="outline" className="border-accent text-accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-sm text-muted-foreground mb-2">Development</p>
                  <div className="flex flex-wrap gap-2">
                    {["OOP", "Data Structures", "Algorithms", "Software Engineering"].map((skill) => (
                      <Badge key={skill} variant="outline" className="border-accent text-accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6 text-accent">Professional Skills</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-sm text-muted-foreground mb-2">Methodologies</p>
                  <div className="flex flex-wrap gap-2">
                    {["Agile", "Scrum", "CTF Competitions", "Event Management"].map((skill) => (
                      <Badge key={skill} variant="outline" className="border-accent text-accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-sm text-muted-foreground mb-2">Emerging Tech</p>
                  <div className="flex flex-wrap gap-2">
                    {["AI/Generative AI", "Exploring", "Tech Innovation"].map((skill) => (
                      <Badge key={skill} variant="outline" className="border-accent text-accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-card/50">
        <div className="container">
          <h2 className="section-title mb-12">Featured Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 bg-background border-border hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold">SecureVault</h3>
                <ExternalLink className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">Password Strength Analyser & Generator</p>
              <p className="text-sm text-foreground mb-6">
                Built a CLI tool that analyzes password entropy, detects weak patterns, and generates cryptographically strong alternatives using NIST guidelines.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Java", "Regex", "Security Logic"].map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-8 bg-background border-border hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold">DataTrack</h3>
                <ExternalLink className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">Student Record Management System</p>
              <p className="text-sm text-foreground mb-6">
                Developed a full CRUD console application with clean architecture, separation of concerns, and persistent MySQL data storage.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Java", "OOP", "MySQL"].map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-8 bg-background border-border hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold">StreakUp</h3>
                <ExternalLink className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">Daily Habit Tracker</p>
              <p className="text-sm text-foreground mb-6">
                Built a habit tracking application with streak calculation, reset conditions, and progress summaries for simple and reliable experience.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Java", "Logic Design"].map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container">
          <h2 className="section-title mb-12">Experience & Achievements</h2>

          <div className="space-y-6">
            <Card className="p-8 bg-card border-border">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">Senior Coordinator, Cyber Space Club</h3>
                  <p className="text-sm text-accent">Manipal University Jaipur</p>
                </div>
                <span className="text-xs text-muted-foreground">Sep 2025 — Present</span>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Co-organized Rewind and Recode — a national-level hackathon in collaboration with IIIT Bhubaneswar</li>
                <li>• Plan and run club workshops, CTF events, and cybersecurity awareness sessions</li>
                <li>• Coordinate between organizers, participants, and partner institutions</li>
              </ul>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">MAHE Mobility Challenge</h3>
                  <p className="text-sm text-accent">Cybersecurity Track — Shortlisted</p>
                </div>
                <span className="text-xs text-muted-foreground">Apr 2026</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Selected among top participants in the Cybersecurity track of the national-level MAHE Mobility Challenge.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">FedEx Hackathon — Shastra 2026</h3>
                  <p className="text-sm text-accent">IIT Madras</p>
                </div>
                <span className="text-xs text-muted-foreground">Feb 2026</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Participated in FedEx-sponsored Hackathon, working on logistics and tech innovation problems.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">E-Summit Ideastorm — Prelims</h3>
                  <p className="text-sm text-accent">IIT Roorkee • Enactus MUJ</p>
                </div>
                <span className="text-xs text-muted-foreground">Jan 2026</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Shortlisted for preliminary round of national entrepreneurship challenge, pitched tech-based idea.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">Synapse 2025 — Hackathon & CTF</h3>
                  <p className="text-sm text-accent">Google Developer Group & Cyber Phantom</p>
                </div>
                <span className="text-xs text-muted-foreground">Nov 2025</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Competed in 2-day Hackathon and Capture The Flag event, applying cybersecurity and problem-solving skills.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-card/50">
        <div className="container">
          <h2 className="section-title mb-12">Certifications</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Google Cybersecurity Professional Certificate", issuer: "Google • Coursera" },
              { name: "Java Foundation Certification", issuer: "Infosys Springboard • Mar 2026" },
              { name: "Data Structures and Algorithms Using Java", issuer: "Infosys Springboard • Mar 2026" },
              { name: "Database Management System (Part 1 & 2)", issuer: "Infosys Springboard • Mar 2026" },
              { name: "Introduction to NoSQL Databases", issuer: "Infosys Springboard • Mar 2026" },
              { name: "Software Engineering & Agile Development", issuer: "Infosys Springboard • Mar 2026" },
              { name: "Agile Scrum in Practice", issuer: "Infosys Springboard • Mar 2026" },
              { name: "Introduction to Forensic Science", issuer: "NTU Singapore • Coursera • Feb 2026" },
            ].map((cert, idx) => (
              <Card key={idx} className="p-6 bg-background border-border hover:border-accent transition-colors">
                <h3 className="font-semibold text-sm mb-2">{cert.name}</h3>
                <p className="text-xs text-accent">{cert.issuer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="section-title mb-6">Let's Connect</h2>
            <p className="text-lg text-muted-foreground mb-12">
              I'm always interested in hearing about new opportunities and projects. Feel free to reach out!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-accent hover:bg-accent/90 text-background"
                onClick={() => window.location.href = "mailto:Rounak1700@gmail.com"}
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Me
              </Button>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10"
              >
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </Button>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10"
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-card/50">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Rounak Singh. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Designed & Built with React + Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
