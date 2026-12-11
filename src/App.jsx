import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Logostrip from "./components/Logostrip";
import FeatureSection from "./components/FeatureSection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import herobg from "./assets/herobg.png";

function App() {
  return (
    <div
  className="bg-slate-950 text-white"
  style={{
    backgroundImage:
      "radial-gradient(ellipse at 15% 20%, rgba(34,211,238,0.12), transparent 40%), radial-gradient(ellipse at 85% 55%, rgba(139,92,246,0.14), transparent 45%)",
  }}
>
      <div
        className="min-h-screen"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${herobg})`,
          backgroundSize: "cover",
          backgroundPosition: "68% center",
        }}
      >
        <Navbar />
        <Hero />
      </div>

      <Logostrip />
      <FeatureSection
        id="product"
        tag="Agent OS"
        headline="Build AI agents that resolve customer issues automatically."
        stats={[
          { value: "12,431", label: "Conversations" },
          { value: "94%", label: "Satisfaction" },
          { value: "89%", label: "Resolution" },
        ]}
      >
        <div className="p-4 md:p-8 md:h-[590px]">
          <div className="grid grid-cols-3 gap-3 md:gap-6 mb-8">
            <div className="bg-slate-800/60 border border-white/10 rounded-xl p-3 md:p-6">
              <h3 className="text-slate-400 text-xs md:text-sm text-sm">Open Tickets</h3>
              <p className="text-2xl md:text-3xl font-bold mt-2">248</p>
            </div>

            <div className="bg-slate-800/60 border border-white/10 rounded-xl p-3 md:p-6">
              <h3 className="text-slate-400 text-xs md:text-sm text-sm">Resolved Today</h3>
              <p className="text-2xl md:text-3xl font-bold mt-2">192</p>
            </div>

            <div className="bg-slate-800/60 border border-white/10 rounded-xl p-3 md:p-6">
              <h3 className="text-slate-400 text-xs md:text-sm text-sm">Response Time</h3>
              <p className="text-2xl md:text-3xl font-bold mt-2">2.4s</p>
            </div>
          </div>

          <div className="bg-slate-800/60 border border-white/10 rounded-xl p-3 md:p-6">
            <h3 className="font-semibold mb-4">Recent Conversations</h3>

            <div className="space-y-3">
              <div className="flex justify-between gap-3 bg-slate-900 p-3 md:p-4 rounded-lg text-sm md:text-base text-left">
                <span>Order Issue #1284</span>
                <span className="text-emerald-400 whitespace-nowrap">Resolved</span>
              </div>

              <div className="flex justify-between gap-3 bg-slate-900 p-3 md:p-4 rounded-lg text-sm md:text-base text-left">
                <span>Payment Failed #1285</span>
                <span className="text-amber-400 whitespace-nowrap">Pending</span>
              </div>

              <div className="flex justify-between gap-3 bg-slate-900 p-3 md:p-4 rounded-lg text-sm md:text-base text-left">
                <span>Refund Request #1286</span>
                <span className="text-emerald-400 whitespace-nowrap">Resolved</span>
              </div>
            </div>
          </div>
        </div>
      </FeatureSection>

      <FeatureSection
        tag="Ghostwriter"
        headline="Generate accurate customer response in seconds."
        stats={[
          { value: "8,231", label: "Messages Generated" },
          { value: "97%", label: "Accuracy" },
          { value: "2.4s", label: "Avg Response Time" },
        ]}
      >
        <div className="p-4 md:p-8 md:h-[590px]">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-800/60 border border-white/10 rounded-xl p-3 md:p-6 min-h-[250px]">
              <h3 className="font-semibold mb-4">Suggested Reply</h3>
              <p className="text-slate-300">
                Hi Sarah, I can see your order was delayed. We've expedited
                shipping and your package should arrive within 24 hours...
              </p>
            </div>

            <div className="bg-slate-800/60 border border-white/10 rounded-xl p-3 md:p-6 min-h-[250px]">
              <h3 className="font-semibold mb-4">AI Confidence</h3>
              <div className="h-4 bg-slate-700 rounded-full mt-10">
                <div className="h-4 w-[97%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              </div>
              <p className="mt-3 font-semibold">97%</p>
            </div>
          </div>
        </div>
      </FeatureSection>

      <FeatureSection
        tag="Insights"
        headline="Use AI to improve support quality and team performance."
        stats={[
          { value: "1.2M", label: "Interactions" },
          { value: "92%", label: "Retention" },
          { value: "34%", label: "Efficiency Gain" },
        ]}
      >
        <div className="p-4 md:p-8 md:h-[590px]">
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-2">
                <span>Customer Satisfaction</span>
                <span>92%</span>
              </div>

              <div className="h-4 bg-slate-700 rounded-full">
                <div className="h-4 w-[92%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Resolution Rate</span>
                <span>89%</span>
              </div>

              <div className="h-4 bg-slate-700 rounded-full">
                <div className="h-4 w-[89%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Agent Productivity</span>
                <span>95%</span>
              </div>

              <div className="h-4 bg-slate-700 rounded-full">
                <div className="h-4 w-[95%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </FeatureSection>
      <CTA />
      <Footer />
    </div>
  );
}
export default App;
