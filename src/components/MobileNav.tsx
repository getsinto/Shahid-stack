import { Home, Briefcase, Server, MessageCircle, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface MobileNavProps {
  onChatClick: () => void;
}

const MobileNav = ({ onChatClick }: MobileNavProps) => {
  const [activeTab, setActiveTab] = useState("home");

  const navItems = [
    { id: "home", icon: Home, href: "#home", label: "Home" },
    { id: "portfolio", icon: Briefcase, href: "#portfolio", label: "Projects" },
    { id: "services", icon: Server, href: "#services", label: "Services" },
    { id: "contact", icon: Mail, href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (href: string, id: string) => {
    setActiveTab(id);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-primary/20 pb-safe"
    >
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.href, item.id)}
            className={`flex flex-col items-center justify-center w-16 h-12 rounded-lg transition-all ${
              activeTab === item.id
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <motion.div
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
              className="relative"
            >
              <item.icon size={20} />
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.div>
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
        <button
          onClick={onChatClick}
          className="flex flex-col items-center justify-center w-16 h-12 rounded-lg text-muted-foreground hover:text-foreground transition-all"
        >
          <motion.div
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(59, 130, 246, 0)",
                "0 0 0 8px rgba(59, 130, 246, 0)",
                "0 0 0 0 rgba(59, 130, 246, 0)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            <MessageCircle size={20} />
            <motion.div
              className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>
          <span className="text-xs mt-1">Chat</span>
        </button>
      </div>
    </motion.nav>
  );
};

export default MobileNav;
