import { Clock, Zap, Save, Download, Sparkles, Shield, Globe, TrendingUp } from "lucide-react";

interface InfoSectionProps {
  isDarkMode: boolean;
}

export function InfoSection({ isDarkMode }: InfoSectionProps) {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Get comprehensive summaries in seconds, not minutes. Save time while staying informed.",
    },
    {
      icon: Sparkles,
      title: "Smart Summaries",
      description: "Choose from brief overviews, detailed analyses, or key points format based on your needs.",
    },
    {
      icon: Clock,
      title: "Timestamp Navigation",
      description: "Jump to important moments with automatically generated timestamps and highlights.",
    },
    {
      icon: Save,
      title: "History Tracking",
      description: "All your summaries are saved locally. Access them anytime, even offline.",
    },
    {
      icon: Download,
      title: "Export Ready",
      description: "Download summaries as text files or copy to clipboard with one click.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "All data stored locally on your device. Your viewing history stays private.",
    },
    {
      icon: Globe,
      title: "Works Anywhere",
      description: "Fully responsive design works perfectly on desktop, tablet, and mobile devices.",
    },
    {
      icon: TrendingUp,
      title: "Always Improving",
      description: "Regular updates with new features and improvements based on user feedback.",
    },
  ];

  const useCases = [
    {
      title: "Students & Researchers",
      description: "Quickly extract key information from educational videos and lectures. Perfect for study notes and research.",
    },
    {
      title: "Busy Professionals",
      description: "Stay updated with industry news and tutorials without watching entire videos. Maximize productivity.",
    },
    {
      title: "Content Creators",
      description: "Research competitor content and analyze trending videos efficiently. Generate content ideas faster.",
    },
    {
      title: "Language Learners",
      description: "Get written summaries of video content to improve comprehension and vocabulary.",
    },
  ];

  const stats = [
    { number: "100%", label: "Free to Use" },
    { number: "3", label: "Summary Formats" },
    { number: "∞", label: "Unlimited Summaries" },
    { number: "0", label: "Ads or Trackers" },
  ];

  return (
    <div className="mt-16 space-y-16">
      {/* Stats Section */}
      <div className={`rounded-xl p-8 ${isDarkMode ? "bg-slate-900 border border-slate-800" : "bg-white border border-slate-200"}`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`text-3xl mb-2 ${isDarkMode ? "text-teal-400" : "text-teal-600"}`}>
                {stat.number}
              </div>
              <div className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div>
        <h2 className={`text-2xl mb-8 text-center ${isDarkMode ? "text-white" : "text-slate-900"}`}>
          Why Choose Our Summarizer?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg transition-transform hover:scale-105 ${
                isDarkMode ? "bg-slate-900 border border-slate-800 hover:border-teal-500" : "bg-white border border-slate-200 hover:shadow-lg"
              }`}
            >
              <feature.icon className={`w-8 h-8 mb-4 ${isDarkMode ? "text-teal-400" : "text-teal-600"}`} />
              <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                {feature.title}
              </h3>
              <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className={`rounded-xl p-8 ${isDarkMode ? "bg-slate-900 border border-slate-800" : "bg-white border border-slate-200"}`}>
        <h2 className={`text-2xl mb-8 text-center ${isDarkMode ? "text-white" : "text-slate-900"}`}>
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
              isDarkMode ? "bg-teal-900 text-teal-400" : "bg-teal-100 text-teal-600"
            }`}>
              1
            </div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Paste URL
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              Copy and paste any YouTube video URL into the input field
            </p>
          </div>
          <div className="text-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
              isDarkMode ? "bg-teal-900 text-teal-400" : "bg-teal-100 text-teal-600"
            }`}>
              2
            </div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Choose Format
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              Select your preferred summary type and options
            </p>
          </div>
          <div className="text-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
              isDarkMode ? "bg-teal-900 text-teal-400" : "bg-teal-100 text-teal-600"
            }`}>
              3
            </div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Get Summary
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              Receive your summary instantly with download and copy options
            </p>
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div>
        <h2 className={`text-2xl mb-8 text-center ${isDarkMode ? "text-white" : "text-slate-900"}`}>
          Perfect For Everyone
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg ${
                isDarkMode ? "bg-slate-900 border border-slate-800" : "bg-white border border-slate-200"
              }`}
            >
              <h3 className={`mb-3 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                {useCase.title}
              </h3>
              <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                {useCase.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className={`rounded-xl p-8 ${isDarkMode ? "bg-slate-900 border border-slate-800" : "bg-white border border-slate-200"}`}>
        <h2 className={`text-2xl mb-8 text-center ${isDarkMode ? "text-white" : "text-slate-900"}`}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          <div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Is this tool really free?
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              Yes! This tool is completely free to use with no hidden fees, subscriptions, or paywalls. All features are available to everyone.
            </p>
          </div>
          <div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              How are my summaries stored?
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              All summaries are stored locally in your browser using localStorage. This means your data never leaves your device and remains completely private.
            </p>
          </div>
          <div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              What types of videos work best?
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              The summarizer works with any public YouTube video. Educational content, tutorials, lectures, and informational videos tend to produce the most useful summaries.
            </p>
          </div>
          <div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Can I use summaries for my work or studies?
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              Absolutely! Summaries can be downloaded and used for personal notes, research, or study materials. Always remember to cite original sources when appropriate.
            </p>
          </div>
          <div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              How accurate are the summaries?
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              The summaries provide a contextual overview based on video information. For AI-powered summaries with higher accuracy, you can integrate with services like OpenAI, Claude, or Groq (see SETUP_REAL_AI.md).
            </p>
          </div>
          <div>
            <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Does this work on mobile devices?
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
              Yes! The app is fully responsive and works seamlessly on smartphones, tablets, and desktop computers. Your theme preference and history sync across devices when using the same browser.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center py-8">
        <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
          Built with React, TypeScript, and Tailwind CSS • Open Source • Privacy Focused
        </p>
        <p className={`text-xs mt-2 ${isDarkMode ? "text-slate-500" : "text-slate-500"}`}>
          No data collection • No cookies • No tracking • Your privacy matters
        </p>
      </div>
    </div>
  );
}
