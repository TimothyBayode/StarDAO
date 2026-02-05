import { Wallet, TrendingUp } from "lucide-react";

const ReadyToVote = () => {
  return (
    <section className="bg-background px-4 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-4xl font-bold text-foreground md:text-5xl">
          Ready to <span className="text-accent">Vote</span>?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Cast Your Vote in <span className="font-semibold text-accent">&lt;1 Min</span>
        </p>

        {/* Connect Wallet Card */}
        <div className="mt-12 rounded-2xl glass-card-purple p-8">
          <h3 className="text-2xl font-bold text-foreground">
            Connect Your Wallet to Start Voting
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            MetaMask, WalletConnect, and Coinbase Wallet supported
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="flex items-center gap-2 rounded-full bg-gradient-purple px-8 py-3 font-semibold text-white transition-all hover:opacity-90">
              <Wallet className="h-5 w-5" />
              Connect Wallet
            </button>
            <button className="flex items-center gap-2 rounded-full border border-border bg-secondary/30 px-6 py-3 text-sm text-muted-foreground transition-all hover:bg-secondary/50">
              <TrendingUp className="h-4 w-4 text-accent" />
              Join Our DAO for Exclusive Governance Perks!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReadyToVote;
