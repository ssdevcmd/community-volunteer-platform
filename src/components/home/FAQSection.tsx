
"use client";

import { useState } from "react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    question: "How can I become a volunteer?",
    answer:
      "Create an account on the platform and submit a volunteer application with your information, skills, and motivation. After your application is reviewed and approved, you can access volunteer features.",
  },
  {
    question: "How can I join a community event?",
    answer:
      "Explore the available events and open an event's details. Log in with your volunteer account and select Register Now if registration is still open.",
  },
  {
    question: "Can I organize my own community event?",
    answer:
      "Yes! Create an account and access the volunteer or organizer application process available on the platform. Once you have organizer access, you can create and manage community events.",
  },
  {
    question: "Is joining an event free?",
    answer:
      "You can explore published events on the platform. Check each event's details for its requirements and any participation-related information.",
  },
  {
    question: "How can I manage my organized events?",
    answer:
      "Organizers can use their dashboard to create events, manage their published events, and review volunteer applications or registrations.",
  },
  {
    question: "Can I browse events without an account?",
    answer:
      "Yes! Anyone can explore the public events page. However, you need to log in to view individual event details and access registration features.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            <MessageCircleQuestion size={16} />
            Got Questions?
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked <span className="text-emerald-600">Questions</span>
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Find answers to common questions about volunteering and
            organizing community events.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition ${
                  isOpen
                    ? "border-emerald-200 bg-emerald-50/40"
                    : "border-gray-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-emerald-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    <p className="border-t border-emerald-100 pt-4 text-sm leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
