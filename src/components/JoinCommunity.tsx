import { Users, MessageSquare, Send } from "lucide-react";

const JoinCommunity = () => {
  return (
    <section className="bg-background px-4 py-24">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-foreground md:text-5xl">
            Join the <span className="text-gradient-cyan-purple">StarDAO Community</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Connect with passionate governance enthusiasts and shape the future together
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-3">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-accent">12,033+</span>
            <span className="text-sm font-medium text-foreground">Community Members</span>
          </div>
        </div>

        {/* Social Cards */}
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          {/* Discord Card */}
          <div className="rounded-xl border border-border bg-gradient-card-purple p-6">
            <div className="flex gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary">
                <MessageSquare className="h-7 w-7 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground">Join Our Discord</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Connect with 8,000+ members, discuss proposals, and get real-time updates
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-accent to-cyan-light"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">+8,243 online now</span>
                </div>
              </div>
            </div>
          </div>

          {/* Twitter Card */}
          <div className="rounded-xl border border-border bg-gradient-card-cyan p-6">
            <div className="flex gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary">
                <svg viewBox="0 0 24 24" className="h-7 w-7 text-foreground" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground">Follow on X</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Stay updated with the latest proposals, votes, and community highlights
                </p>
                <div className="mt-4 flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground">12.5K followers</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-accent">Active daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Early Access Form */}
        <div className="rounded-2xl border border-border bg-card p-8">
          <h3 className="mb-2 text-center text-2xl font-bold text-foreground">Get Early Access</h3>
          <p className="mb-8 text-center text-sm text-muted-foreground">
            Join our community and start voting today
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Wallet Address</label>
              <input
                type="text"
                placeholder="0x..."
                className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Email Address</label>
              <input
                type="email"
                placeholder="timothybayode76@gmail.com"
                className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-purple-horizontal py-4 text-base font-semibold text-white transition-all hover:opacity-90">
            <Send className="h-5 w-5" />
            Join DAO & Vote
          </button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            By joining, you agree to our{" "}
            <a href="#" className="text-accent hover:underline">Terms of Service</a>
            {" "}and{" "}
            <a href="#" className="text-accent hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default JoinCommunity;
