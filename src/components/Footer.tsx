import { FileText, MessageSquare } from "lucide-react";
import stardaoLogo from "@/assets/stardao-logo.png";

const Footer = () => {
  return (
    <footer className="bg-background">
      {/* Help Link */}
      <div className="py-8 text-center">
        <p className="text-muted-foreground">
          Need help getting started?{" "}
          <a href="#" className="text-primary hover:underline">
            Read our governance guide
          </a>
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center gap-2 md:items-start">
            <img src={stardaoLogo} alt="StarDAO" className="h-14" />
            <p className="text-sm text-muted-foreground">
              Decentralized governance for the future
            </p>
          </div>

          {/* Doc Links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <FileText className="h-4 w-4" />
              Whitepaper
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg border border-primary/50 bg-transparent px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              Governance Docs
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center gap-2 md:items-end">
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary transition-colors hover:bg-secondary/80"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-foreground" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary transition-colors hover:bg-secondary/80"
              >
                <MessageSquare className="h-5 w-5 text-foreground" />
              </a>
            </div>
            <span className="text-sm text-muted-foreground">Join our community</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2025 StarDAO. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>

      {/* Design Credit Disclaimer */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center">
          <p className="text-xs text-muted-foreground">
            Original design sourced from Behance. Designer unknown.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
