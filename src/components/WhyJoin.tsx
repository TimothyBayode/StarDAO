import { ChevronDown, Vote, Users, FileText, Shield } from "lucide-react";
import { useState } from "react";

const faqItems = [
  { question: "What is a DAO?", answer: "A DAO (Decentralized Autonomous Organization) is a community-led entity with no central authority, governed by smart contracts and token holders." },
  { question: "How do I vote?", answer: "Connect your wallet, browse active proposals, and cast your vote. It's gas-free and takes less than 30 seconds." },
  { question: "What can I vote on?", answer: "You can vote on treasury allocations, protocol upgrades, community initiatives, and governance proposals." },
  { question: "How do I create a proposal?", answer: "Any member with sufficient voting power can create a proposal through the governance portal." },
];

const stats = [
  { icon: Vote, value: "127,483", label: "Total Votes Cast", color: "text-accent" },
  { icon: Users, value: "8,247", label: "Active Voters", color: "text-purple" },
  { icon: FileText, value: "189", label: "Proposals Passed", color: "text-accent" },
  { icon: Shield, value: "$12.5M", label: "Treasury Value", color: "text-accent" },
];

const WhyJoin = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-background px-4 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-foreground md:text-5xl">
            Why Join <span className="text-gradient-purple">StarDAO</span>?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Learn how decentralized governance empowers you to shape the future
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Governance 101 - FAQ Accordion */}
          <div>
            <h3 className="mb-6 text-xl font-bold text-foreground">Governance 101</h3>
            <div className="space-y-3">
              {faqItems.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border bg-secondary/30 transition-all"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="text-sm font-medium text-foreground">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-muted-foreground transition-transform ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openIndex === index && (
                    <div className="border-t border-border px-5 py-4">
                      <p className="text-sm text-muted-foreground">{item.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* DAO at a Glance - Stats Grid */}
          <div>
            <h3 className="mb-6 text-xl font-bold text-foreground">DAO at a Glance</h3>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center rounded-xl border border-border bg-secondary/30 p-6 text-center"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                  <span className="mt-1 text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
