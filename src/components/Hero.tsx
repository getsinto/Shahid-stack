import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Torus, Box } from "@react-three/drei";
import { Github, Linkedin, Youtube, Dribbble, Facebook, Twitter, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

const titles = [
  "Full Stack Developer",
  "MERN Stack Expert",
  "Mobile App Developer",
  "Cloud Architect",
  "DevOps Engineer",
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Typing animation
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentTitle.length) {
            setDisplayText(currentTitle.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setTitleIndex((prev) => (prev + 1) % titles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  // Particle network background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number }[] = [];
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    const animate = () => {
      ctx.fillStyle = "rgba(10, 10, 10, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.fillStyle = "rgba(59, 130, 246, 0.5)";
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particle.x;
          const dy = particles[j].y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.2 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const socialLinks = [
    { icon: Github, href: "http://github.com/shahidmnk", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/shahid-mehmood-11a880176", label: "LinkedIn" },
    { icon: Youtube, href: "http://youtube.com/@shahidmnk", label: "YouTube" },
    { icon: Dribbble, href: "http://dribbble.com/shahidmnk", label: "Dribbble" },
    { icon: Facebook, href: "http://facebook.com/shahidbiom", label: "Facebook" },
    { icon: Twitter, href: "http://twitter.com/shahidbiom", label: "Twitter" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Overlay Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/10" />
      
      {/* Particle Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
          <Sphere args={[1, 100, 200]} scale={2} position={[-2, 0, 0]}>
            <MeshDistortMaterial color="#3b82f6" attach="material" distort={0.3} speed={1.5} />
          </Sphere>
          <Torus args={[1, 0.3, 16, 100]} scale={1.5} position={[2, 1, 0]} rotation={[0.5, 0.5, 0]}>
            <MeshDistortMaterial color="#8b5cf6" attach="material" distort={0.2} speed={1} />
          </Torus>
          <Box args={[1, 1, 1]} position={[0, -2, 0]} rotation={[0.5, 0.5, 0]}>
            <MeshDistortMaterial color="#ec4899" attach="material" distort={0.25} speed={0.8} />
          </Box>
        </Canvas>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span 
                className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
                style={{
                  backgroundSize: "300% 300%",
                  letterSpacing: "0.05em",
                  fontWeight: "800",
                  textShadow: "0 0 80px rgba(59, 130, 246, 0.5), 0 0 120px rgba(139, 92, 246, 0.3)",
                }}
                animate={{
                  backgroundPosition: ["0% center", "100% center", "0% center"],
                  scale: [1, 1.02, 1],
                  textShadow: [
                    "0 0 80px rgba(59, 130, 246, 0.5), 0 0 120px rgba(139, 92, 246, 0.3)",
                    "0 0 100px rgba(139, 92, 246, 0.7), 0 0 150px rgba(59, 130, 246, 0.5)",
                    "0 0 80px rgba(59, 130, 246, 0.5), 0 0 120px rgba(139, 92, 246, 0.3)",
                  ]
                }}
                transition={{
                  backgroundPosition: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear"
                  },
                  scale: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  textShadow: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                Shahid Mehmood
              </motion.span>
            </motion.h1>

            <motion.div
              className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-8 h-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {displayText}
              <motion.span 
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-primary"
              >
                |
              </motion.span>
            </motion.div>

            <motion.p
              className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Passionate Full Stack Developer with 5+ years of experience specializing in MERN stack,
              mobile development, and cloud solutions. Proven track record of delivering 106+ successful
              projects for clients worldwide.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Button
                size="lg"
                onClick={() => scrollToSection("#portfolio")}
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg hover:shadow-xl transition-all text-lg px-8 py-6"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#contact")}
                className="border-2 border-primary text-primary hover:bg-primary/10 text-lg px-8 py-6"
              >
                Get In Touch
              </Button>
            </motion.div>

            <motion.div
              className="flex gap-4 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-gradient-to-r hover:from-primary hover:to-secondary transition-all"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.5, 1, 0.5],
            y: [0, 10, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <ChevronDown size={32} className="text-primary" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
