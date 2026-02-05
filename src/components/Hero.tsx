import { Wallet, TrendingUp, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import stardaoLogo from "@/assets/stardao-logo.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-4">
        <img src={stardaoLogo} alt="StarDAO" className="h-10 self-center object-contain" />

        <div className="hidden items-center gap-8 md:flex">
          <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Home</a>
          <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Governance</a>
          <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Proposals</a>
          <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Community</a>
          <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">FAQ</a>
        </div>

        <button className="flex items-center gap-2 rounded-full bg-gradient-purple px-5 py-2.5 text-sm font-medium text-white transition-all hover:opacity-90">
          <Wallet className="h-4 w-4" />
          Connect Wallet
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center px-4 pt-16 text-center md:pt-24">
        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          <span className="block text-foreground">Govern with StarDAO:</span>
          <span className="block text-gradient-cyan-purple">Shape the Future</span>
        </h1>
        
        <p className="mt-6 text-lg text-muted-foreground md:text-xl">
          Vote & Propose with Ease—Join <span className="font-semibold text-accent">8,000+</span> Members
        </p>

        {/* Quick Vote Card */}
        <div className="mt-12 w-full max-w-xl">
          <div className="glass-card rounded-2xl p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Quick Vote</span>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-accent">LIVE</span>
              </div>
            </div>

            <div className="mb-6">
              <p className="mb-2 text-xs text-muted-foreground">Select Proposal</p>
              <button className="flex w-full items-center justify-between rounded-lg bg-secondary px-4 py-3 text-left text-sm text-foreground">
                <span>Proposal #42: Treasury Allocation</span>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 rounded-lg bg-accent py-3 text-sm font-semibold text-accent-foreground transition-all hover:opacity-90">
                Vote For
              </button>
              <button className="flex-1 rounded-lg bg-destructive py-3 text-sm font-semibold text-destructive-foreground transition-all hover:opacity-90">
                Vote Against
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Gas-free voting • Results in real-time
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <button className="flex items-center gap-2 rounded-full bg-gradient-purple px-8 py-4 text-base font-semibold text-white transition-all hover:opacity-90">
            Join Governance Now
            <span className="text-lg">→</span>
          </button>
          
          <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-3">
            <span className="h-2 w-2 animate-pulse-glow rounded-full bg-accent" />
            <span className="text-sm text-muted-foreground">Active Proposals:</span>
            <span className="text-sm font-semibold text-accent">29</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
