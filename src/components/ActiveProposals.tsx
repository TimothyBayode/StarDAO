import { Clock } from "lucide-react";

interface Proposal {
  id: number;
  status: "Active" | "Closing Soon";
  title: string;
  description: string;
  forVotes: string;
  againstVotes: string;
  timeLeft: string;
}

const proposals: Proposal[] = [
  {
    id: 42,
    status: "Active",
    title: "Treasury Allocation for Q2 2025",
    description: "Allocate $2M from treasury for ecosystem development and partnerships",
    forVotes: "6,847",
    againstVotes: "1,203",
    timeLeft: "2 days left",
  },
  {
    id: 41,
    status: "Active",
    title: "Protocol Upgrade v2.0",
    description: "Implement gas optimization and new governance features",
    forVotes: "5,123",
    againstVotes: "892",
    timeLeft: "5 days left",
  },
  {
    id: 40,
    status: "Closing Soon",
    title: "Community Grant Program",
    description: "Launch $500K grant program for community projects",
    forVotes: "7,234",
    againstVotes: "456",
    timeLeft: "18 hours left",
  },
];

const ActiveProposals = () => {
  return (
    <section className="bg-background px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 text-center text-3xl font-bold text-foreground">Active Proposals</h2>

        <div className="space-y-4">
          {proposals.map((proposal) => (
            <div
              key={proposal.id}
              className="rounded-xl border-l-4 border-l-accent border-t border-r border-b border-border bg-card p-6"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">#{proposal.id}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        proposal.status === "Active"
                          ? "bg-accent/20 text-accent"
                          : "bg-destructive/20 text-destructive"
                      }`}
                    >
                      {proposal.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground">{proposal.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{proposal.description}</p>

                  <div className="mt-4 flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      <span className="text-muted-foreground">For:</span>
                      <span className="font-semibold text-accent">{proposal.forVotes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-destructive" />
                      <span className="text-muted-foreground">Against:</span>
                      <span className="font-semibold text-destructive">{proposal.againstVotes}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {proposal.timeLeft}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button className="rounded-lg border border-accent bg-transparent px-6 py-2 text-sm font-medium text-accent transition-all hover:bg-accent/10">
                    Vote For
                  </button>
                  <button className="rounded-lg border border-destructive bg-transparent px-6 py-2 text-sm font-medium text-destructive transition-all hover:bg-destructive/10">
                    Vote Against
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActiveProposals;
