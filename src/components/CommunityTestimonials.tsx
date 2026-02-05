import { Users, MessageCircle, Repeat2, Heart, BadgeCheck } from "lucide-react";

interface Testimonial {
  name: string;
  handle: string;
  avatar: string;
  content: string;
  time: string;
  replies: number;
  retweets: number;
  likes: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Timothy Bayode",
    handle: "@timothybayode",
    avatar: "S",
    content: "Just cast my first vote on @StarDAO! The UX is incredibly smooth - took less than 30 seconds. This is how governance should work!",
    time: "2h ago",
    replies: 234,
    retweets: 234,
    likes: 847,
  },
  {
    name: "Timothy",
    handle: "@timothy.eth",
    avatar: "A",
    content: "The gas-free voting on StarDAO is a game changer. Finally, a DAO that respects its members' wallets. Been voting on every proposal since I joined!",
    time: "5h ago",
    replies: 156,
    retweets: 189,
    likes: 623,
  },
];

const CommunityTestimonials = () => {
  return (
    <section className="bg-background px-4 py-24">
      <div className="mx-auto max-w-4xl">
        {/* Badge */}
        <div className="mb-8 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-5 py-2">
            <Users className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">Trusted by 8,000+ Members</span>
          </div>
        </div>

        {/* Header */}
        <h2 className="mb-4 text-center text-4xl font-bold text-foreground md:text-5xl">
          What the <span className="text-gradient-purple">Community</span> Says
        </h2>
        <p className="mb-12 text-center text-muted-foreground">
          Join thousands of active DAO members shaping the future of decentralized governance
        </p>

        {/* Testimonials */}
        <div className="space-y-4">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-purple text-lg font-bold text-white">
                  {testimonial.avatar}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">{testimonial.name}</span>
                    <BadgeCheck className="h-4 w-4 text-accent" />
                    <span className="text-sm text-muted-foreground">{testimonial.handle}</span>
                    <span className="text-sm text-muted-foreground">· {testimonial.time}</span>
                  </div>
                  
                  <p className="mt-2 text-foreground">{testimonial.content}</p>
                  
                  <div className="mt-4 flex items-center gap-8 text-muted-foreground">
                    <button className="flex items-center gap-2 transition-colors hover:text-accent">
                      <MessageCircle className="h-4 w-4" />
                      <span className="text-sm">Reply</span>
                    </button>
                    <button className="flex items-center gap-2 transition-colors hover:text-accent">
                      <Repeat2 className="h-4 w-4" />
                      <span className="text-sm">{testimonial.retweets}</span>
                    </button>
                    <button className="flex items-center gap-2 transition-colors hover:text-destructive">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{testimonial.likes}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityTestimonials;
