import { ArrowRight } from "lucide-react";

const stats = [
  { value: "25", label: "Active Proposals", sublabel: "+3 this week", color: "text-accent" },
  { value: "8,247", label: "Total Participants", sublabel: "+542 this month", color: "text-accent" },
  { value: "142M STAR", label: "Voting Power", sublabel: "89% turnout", color: "text-purple" },
];

const LiveVotingStats = () => {
  return (
    <section className="bg-background px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-border bg-gradient-to-b from-secondary/40 to-secondary/20 p-8">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="text-xl font-bold text-foreground">Live Voting Stats</h3>
            <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
              Updated Real-time
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-secondary/30 p-6 text-center"
              >
                <span className={`text-3xl font-bold ${stat.color}`}>{stat.value}</span>
                <p className="mt-1 text-sm font-medium text-foreground">{stat.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.sublabel}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Powered by Snapshot</span>
            <a href="#" className="flex items-center gap-1 text-sm text-accent transition-colors hover:underline">
              View Full Dashboard
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveVotingStats;
