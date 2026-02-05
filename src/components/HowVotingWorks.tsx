import { Link, FileText, CheckSquare, BarChart3 } from "lucide-react";

const steps = [
  { number: 1, icon: Link, title: "Connect Wallet" },
  { number: 2, icon: FileText, title: "Browse Proposals" },
  { number: 3, icon: CheckSquare, title: "Cast Your Vote" },
  { number: 4, icon: BarChart3, title: "Track Results" },
];

const HowVotingWorks = () => {
  return (
    <section className="bg-background px-4 py-16">
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border border-border bg-gradient-to-b from-secondary/40 to-secondary/20 p-6">
          <h3 className="mb-6 text-center text-lg font-bold text-foreground">How Voting Works</h3>
          
          <div className="space-y-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex items-center gap-4 rounded-xl bg-secondary/50 px-4 py-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-purple text-sm font-bold text-white">
                  {step.number}
                </div>
                <step.icon className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{step.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowVotingWorks;
