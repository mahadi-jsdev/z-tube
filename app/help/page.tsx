import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How do I upload a video?",
    answer:
      "You can upload a video by clicking the 'Upload' icon (cloud with an arrow) in the header, or by navigating to the 'Upload' page from the sidebar. Then, drag and drop your video file or select it from your computer.",
  },
  {
    question: "How can I search for videos?",
    answer:
      "Use the search bar at the top of the page. Type in keywords related to the video, channel, or topic you're looking for and press Enter or click the search icon.",
  },
  {
    question: "Where can I find my watched videos?",
    answer:
      "Your watched videos are listed on the 'History' page, accessible from the sidebar menu.",
  },
  {
    question: "How do I subscribe to a channel?",
    answer:
      "On a video's detail page, you'll find a 'Subscribe' button next to the channel's name. Click it to subscribe and receive updates from that channel.",
  },
  {
    question: "Can I save videos to watch later?",
    answer:
      "Yes, you can save videos to watch later. Look for a 'Watch Later' option (often a clock icon) on video cards or detail pages. Your saved videos will appear on the 'Watch Later' page in the sidebar.",
  },
];

export default function Help() {
  return (
    <div className="p-6 overflow-y-auto max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
        <HelpCircle size={32} /> Help & FAQ
      </h1>

      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-[var(--surface-color)] p-6 rounded-lg shadow-md"
          >
            <h2 className="text-xl font-semibold text-white mb-2">
              {faq.question}
            </h2>
            <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-lg text-gray-400">
          Still need help? Contact our support team at{" "}
          <a
            href="mailto:support@ztube.com"
            className="text-[var(--primary-color)] hover:underline"
          >
            support@ztube.com
          </a>
        </p>
      </div>
    </div>
  );
}

