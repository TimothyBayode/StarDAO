import Hero from "@/components/Hero";
import WhyJoin from "@/components/WhyJoin";
import HowVotingWorks from "@/components/HowVotingWorks";
import ReadyToVote from "@/components/ReadyToVote";
import ActiveProposals from "@/components/ActiveProposals";
import CommunityTestimonials from "@/components/CommunityTestimonials";
import LiveVotingStats from "@/components/LiveVotingStats";
import JoinCommunity from "@/components/JoinCommunity";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <WhyJoin />
      <HowVotingWorks />
      <ReadyToVote />
      <ActiveProposals />
      <CommunityTestimonials />
      <LiveVotingStats />
      <JoinCommunity />
      <Footer />
    </div>
  );
};

export default Index;
