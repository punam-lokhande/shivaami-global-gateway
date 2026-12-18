import Header from "@/components/layout/Header";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, ArrowLeft, CheckCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import WatchOnDemandForm from "@/components/WatchOnDemandForm";
import advaitToraskar from "@/assets/speakers/advait-toraskar.jpeg";

const learningTopics = [
  {
    title: "Understanding the DPDP Act",
    description: "Get familiar with the Act, its applicability, key provisions, organisational obligations, and potential penalties.",
  },
  {
    title: "Assessing Your Data Protection Readiness",
    description: "Understand where personal data resides within your organisation, who has access to it, and what areas may require attention.",
  },
  {
    title: "Preparing for Compliance",
    description: "Explore the key actions organisations should prioritise before the May 2027 compliance milestone and understand which teams need to be involved.",
  },
  {
    title: "Live Expert Q&A",
    description: "Get your questions answered and gain practical insights into addressing data protection challenges within your organisation.",
  },
];

const OnDemandDPDPAct = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <link rel="canonical" href="https://www.shivaami.com/on-demand-dpdp-act" />
      </Helmet>
      <Header />

      <section className="relative flex items-center overflow-hidden bg-gradient-to-r from-[#0C4594] via-[#0C4594] to-[#1a5cb8]">
        <div className="relative w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 pt-[120px] sm:pt-28 md:pt-32 lg:pt-36 pb-8 sm:pb-10 md:pb-12 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <Link to="/webinar" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back to Webinars</span>
            </Link>
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 sm:mb-3 leading-tight">
              DPDP Act: From Awareness to Compliance Readiness
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#38B6FF] leading-tight">
              Is your organisation prepared for India's Digital Personal Data Protection Act?
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="w-full px-6 sm:px-8 lg:px-16 xl:px-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-[#0C4594] font-medium">
                  <Calendar className="w-5 h-5 flex-shrink-0" />
                  <span>Tuesday, 15 December 2026</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Clock className="w-5 h-5 text-[#0C4594] flex-shrink-0" />
                  <span>11:00 AM – 12:00 PM IST</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-[#0C4594] flex-shrink-0" />
                  <span>Online</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#38B6FF]/10 to-[#0C4594]/10 border border-[#38B6FF]/30 rounded-xl p-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    This webinar has ended. Watch the full recording on-demand below.
                  </p>
                </div>
              </div>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full grid grid-cols-3 bg-transparent border-b border-gray-200 rounded-none h-auto p-0 gap-2">
                  <TabsTrigger
                    value="overview"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#0C4594] data-[state=active]:bg-transparent data-[state=active]:text-[#0C4594] px-1 py-3 text-xs sm:text-sm font-medium whitespace-normal leading-tight"
                  >
                    Overview
                  </TabsTrigger>
                  <TabsTrigger
                    value="learning"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#0C4594] data-[state=active]:bg-transparent data-[state=active]:text-[#0C4594] px-1 py-3 text-xs sm:text-sm font-medium whitespace-normal leading-tight"
                  >
                    What Will You Learn?
                  </TabsTrigger>
                  <TabsTrigger
                    value="speaker"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#0C4594] data-[state=active]:bg-transparent data-[state=active]:text-[#0C4594] px-1 py-3 text-xs sm:text-sm font-medium whitespace-normal leading-tight"
                  >
                    Meet the Speaker
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <div className="space-y-4 text-gray-700">
                    <p>
                      With key provisions of the DPDP Act, 2023 and DPDP Rules, 2025 scheduled to take effect from 13 May 2027, organisations need to start understanding their data protection responsibilities and identifying areas that require attention.
                    </p>
                    <p>
                      Join Shivaami and PrivacyShield for an insightful 60-minute session to understand what the Act means for your organisation, what needs to be addressed, and how your teams can start preparing for compliance.
                    </p>
                    <div className="mt-6 bg-gradient-to-r from-[#0C4594] to-[#1a5cb8] rounded-xl p-5 text-white">
                      <p>
                        <strong>The time to prepare is now.</strong> Start your DPDP compliance journey with the right insights.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="learning" className="mt-6">
                  <div className="space-y-4">
                    {learningTopics.map((topic, index) => (
                      <div key={topic.title} className="flex gap-4 p-4 bg-gray-50 rounded-lg border-l-4 border-[#38B6FF]">
                        <div className="w-8 h-8 rounded-full bg-[#0C4594] text-white flex items-center justify-center font-semibold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-[#0C4594] mb-1">{topic.title}</h3>
                          <p className="text-gray-700">{topic.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="speaker" className="mt-6">
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                      <img
                        src={advaitToraskar}
                        alt="Advait Toraskar"
                        className="w-24 h-24 rounded-full object-cover border-4 border-[#38B6FF]/30"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Advait Toraskar</h3>
                        <p className="text-[#0C4594]">CTO, PrivacyShield</p>
                      </div>
                    </div>
                    <p className="text-gray-700">Organised by Shivaami | Presented by PrivacyShield</p>
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:sticky lg:top-32 h-fit"
            >
              <WatchOnDemandForm
                webinarDate="Tuesday, 15 December 2026"
                moduleNumber="Live Webinar"
                moduleName="DPDP Act: From Awareness to Compliance Readiness"
                youtubeUrl="https://youtu.be/vaopSc0nz9c"
                duration="60 minutes"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OnDemandDPDPAct;
