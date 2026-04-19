import { Heart } from "lucide-react";
import { SiTelegram, SiX } from "react-icons/si";
import type { Page } from "../App";

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-20 border-t border-neon-golden/20 bg-black/90 backdrop-blur-xl py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://x.com/Quantummint3517?t=78lto4cp7VUF2wFIY9ZO3Q&s=08"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-golden hover:text-neon-cyan transition-colors"
              aria-label="Twitter/X"
            >
              <SiX className="w-5 h-5" />
            </a>
            <a
              href="https://t.me/Quantummint72"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-golden hover:text-neon-cyan transition-colors"
              aria-label="Telegram"
            >
              <SiTelegram className="w-5 h-5" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            © 2025. Built with{" "}
            <Heart className="w-4 h-4 text-neon-golden fill-neon-golden animate-pulse" />{" "}
            using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-golden hover:text-neon-cyan transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="text-neon-cyan hover:text-neon-golden transition-colors"
            >
              About
            </button>
            <span>•</span>
            <a
              href="https://quantummint.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-cyan hover:text-neon-golden transition-colors"
            >
              Official Website
            </a>
            <span>•</span>
            <span>Built on Internet Computer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
