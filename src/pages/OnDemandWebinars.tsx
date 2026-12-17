import Header from "@/components/layout/Header";
import { Helmet } from 'react-helmet-async';
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Play, Calendar, Clock, User, ExternalLink, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import webinarBanner from "@/assets/banners/webinar-online-meeting.jpg";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { getWebinarStatus, getOnDemandLink, type ScheduledWebinar } from "@/lib/webinarSchedule";

const webinars: (ScheduledWebinar & { id: number; title: string; description: string; time: string; module: string })[] = [
  {
    id: 12,
    title: "DPDP Act: From Awareness to Compliance Readiness",
    description: "With key provisions of the DPDP Act, 2023 and DPDP Rules, 2025 scheduled to take effect from 13 May 2027, organisations need to start understanding their data protection responsibilities and identifying areas that require attention.",
    date: "Tuesday, 15 December 2026",
    endsAt: "2026-12-15T12:00:00+05:30",
    time: "11:00 AM – 12:00 PM IST",
    status: "on-demand",
    link: "/on-demand-dpdp-act",
    module: "DPDP Act"
  },
  {
    id: 11,
    title: "Build, Scale, and Secure your Multi-agent Ecosystem",
    description: "Join Google Cloud and Shivaami AI experts to learn how the Gemini Enterprise Assistant and Agent Platform turn core workflows into governed agents that maximize ROI.",
    date: "Wednesday, Oct 21, 2026",
    endsAt: "2026-10-21T17:45:00Z",
    time: "01:00 PM – 01:45 PM EDT",
    status: "upcoming",
    link: "/register-webinar",
    module: "Gemini Enterprise"
  },
  {
    id: 1,
    title: "Security & Privacy",
    description: "Learn about security and privacy best practices when using Gemini in Google Workspace.",
    date: "Wednesday, August 20, 2025",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/on-demand-security-privacy",
    module: "Module 0"
  },
  {
    id: 2,
    title: "Power of Google Workspace with Gemini",
    description: "Discover how Gemini transforms your daily tasks and boosts productivity across Google Workspace apps.",
    date: "Wednesday, September 03, 2025",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/on-demand-gws-with-gemini",
    module: "Module 1"
  },
  {
    id: 3,
    title: "Prompt Engineering Best Practices",
    description: "Master the art of crafting effective prompts to get the best results from Gemini AI.",
    date: "Wednesday, September 17, 2025",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/on-demand-prompt-engineering",
    module: "Module 2"
  },
  {
    id: 4,
    title: "Gemini App & Gems",
    description: "Explore the Gemini app and learn how to create custom Gems for specialized tasks.",
    date: "Wednesday, October 01, 2025",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/on-demand-gemini-gems",
    module: "Module 3"
  },
  {
    id: 5,
    title: "NotebookLM",
    description: "Discover NotebookLM - your AI-powered research and writing companion for document analysis.",
    date: "Wednesday, October 15, 2025",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/on-demand-notebooklm",
    module: "Module 4"
  },
  {
    id: 6,
    title: "Google Vids",
    description: "Learn to create professional videos with AI assistance using Google Vids.",
    date: "Wednesday, October 29, 2025",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/on-demand-google-vids",
    module: "Module 5"
  },
  {
    id: 9,
    title: "Gemini Enterprise: Build Your Agentic Workforce",
    description: "Join Shivaami and Google Cloud for an executive deep dive on building, deploying, and scaling AI agents to enhance your organization's productivity.",
    date: "Wednesday, May 13, 2026",
    time: "1:00 PM - 2:00 PM EDT",
    status: "on-demand",
    link: "/on-demand-gemini-enterprise",
    module: "Gemini Enterprise"
  },
  {
    id: 8,
    title: "Glean: Beyond Search",
    description: "Learn to build autonomous AI agents. Connect over 100 enterprise connectors to transform your scattered data into a unified, active workforce.",
    date: "Wednesday, February 11, 2026",
    time: "1:00 PM - 1:45 PM EST",
    status: "on-demand",
    link: "/on-demand-glean",
    module: "Glean"
  },
  {
    id: 7,
    title: "Google AI Ultra",
    description: "Explore advanced AI capabilities with Google AI Ultra for enterprise-grade solutions.",
    date: "Wednesday, February 19, 2026",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/register-webinar",
    module: "Module 6"
  },
  {
    id: 10,
    title: "Build Your Agentic Workforce with Gemini Enterprise for Education",
    description: "Join Google Cloud and Shivaami for a deep dive session on how to scale secure, context-aware AI agents across your campus ecosystem.",
    date: "Wednesday, June 10, 2026",
    time: "1:00 PM – 1:45 PM EDT",
    status: "on-demand",
    link: "/on-demand-gemini-enterprise-education",
    module: "Gemini Enterprise"
  },
];

const OnDemandWebinars = () => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    const refresh = () => setNow(Date.now());
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  const upcomingWebinars = webinars.filter(w => getWebinarStatus(w, now) === 'upcoming');
  const onDemandWebinars = webinars.filter(w => getWebinarStatus(w, now) === 'on-demand')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <link rel="canonical" href="https://www.shivaami.com/on-demand-webinars" />
      </Helmet>
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative flex items-center overflow-hidden"
        style={{ backgroundImage: `url(${webinarBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C4594]/95 via-[#0C4594]/70 to-[#0C4594]/40" />
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-8 sm:pb-10 md:pb-12 lg:pb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Webinar
            </h1>
            
            <p className="text-sm sm:text-base lg:text-xl text-white/85 leading-relaxed max-w-2xl">
              Discover Gemini's potential to transform your daily tasks in Google Workspace. Register for our six-part adoption series, available at no cost, presented by our Gemini expert.
            </p>
          </motion.div>
        </div>
      </section>


      {/* Webinar Grid */}
      <section className="py-16 lg:py-20">
        <div className="w-full px-6 sm:px-8 lg:px-16 xl:px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C4594] mb-4">
              Webinar Schedule
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse our complete Gemini Adoption Series. Watch on-demand or register for upcoming sessions.
            </p>
          </motion.div>

          {/* Upcoming Webinars Row */}
          {upcomingWebinars.length > 0 && (
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-[#0C4594] mb-6">Upcoming Sessions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {upcomingWebinars.map((webinar, index) => (
                  <motion.div
                    key={webinar.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden bg-gradient-to-br from-[#0C4594] to-[#1b9dd8] text-white h-full flex flex-col"
                  >
                    <div className="p-4 bg-white/10">
                      <div className="flex items-center justify-end">
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white text-[#0C4594]">
                          Upcoming
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white mt-2 line-clamp-2 min-h-[3.5rem]">
                        {webinar.title}
                      </h3>
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <p className="text-white/85 text-sm mb-4 line-clamp-3 min-h-[3.75rem]">
                        {webinar.description}
                      </p>
                      <div className="space-y-2 mb-5">
                        <div className="flex items-center gap-2 text-sm text-white/80">
                          <Calendar className="w-4 h-4 text-white flex-shrink-0" />
                          <span>{webinar.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-white/80">
                          <Clock className="w-4 h-4 text-white flex-shrink-0" />
                          <span>{webinar.time}</span>
                        </div>
                      </div>
                      <div className="mt-auto">
                        {webinar.link.startsWith("http") ? (
                          <a href={webinar.link} target="_blank" rel="noopener noreferrer">
                            <Button className="w-full bg-white text-[#0C4594] hover:bg-white/90">
                              Register Now <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                          </a>
                        ) : (
                          <Link to={webinar.link}>
                            <Button className="w-full bg-white text-[#0C4594] hover:bg-white/90">
                              Register Now <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* On-Demand Webinars Row */}
          <h3 className="text-xl font-semibold text-[#0C4594] mb-6">On-Demand Sessions</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {onDemandWebinars.map((webinar, index) => (
              <motion.div
                key={webinar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden bg-[#38B6FF]/10 border border-[#38B6FF]/30 h-full flex flex-col"
              >
                <div className="p-4 bg-[#38B6FF]/30">
                  <div className="flex items-center justify-end">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#0C4594] text-white">
                      On-Demand
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0C4594] mt-2 line-clamp-2 min-h-[3.5rem]">
                    {webinar.title}
                  </h3>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 min-h-[3.75rem]">
                    {webinar.description}
                  </p>
                  <div className="space-y-2 mb-5">
                      <div className="flex items-center gap-2 text-sm text-[#0C4594]/70">
                          <Calendar className="w-4 h-4 text-[#0C4594] flex-shrink-0" />
                          <span>{webinar.date}</span>
                    </div>
                      <div className="flex items-center gap-2 text-sm text-[#0C4594]/70">
                          <Clock className="w-4 h-4 text-[#0C4594] flex-shrink-0" />
                          <span>{webinar.time}</span>
                        </div>
                      </div>
                      <div className="mt-auto">
                        {getOnDemandLink(webinar) ? (
                        <Button asChild className="w-full hover:shadow-lg">
                          {getOnDemandLink(webinar)?.startsWith('http') ? (
                            <a href={getOnDemandLink(webinar)} target="_blank" rel="noopener noreferrer">Watch On-Demand</a>
                          ) : (
                            <Link to={getOnDemandLink(webinar) || '/webinar'}>Watch On-Demand</Link>
                          )}
                        </Button>
                        ) : (
                          <Button disabled className="w-full">
                            Recording Coming Soon
                          </Button>
                        )}
                      </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
};

export default OnDemandWebinars;
