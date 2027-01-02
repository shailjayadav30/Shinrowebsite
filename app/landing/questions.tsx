const questions = [
  {
    question: "Which PDFs can I use?",
    answer:
      "A syllabus PDF of up to 4 MB and 100 pages. If yours is bigger, upload only the pages with your syllabus.",
  },
  {
    question: "How long does it take?",
    answer:
      "Usually less than a minute for one subject. Several subjects at once can take a few minutes.",
  },
  {
    question: "Can a roadmap have mistakes?",
    answer:
      "Yes. AI reads your PDF and can miss or misread a topic, so compare the roadmap with your syllabus before you rely on it.",
  },
  {
    question: "What happens to my PDF?",
    answer:
      "It is sent to Google Gemini, which reads the topics in it. Shinro also keeps a copy, so you can make roadmaps for its other subjects later.",
  },
  {
    question: "Can I use it on more than one device?",
    answer:
      "Your spaces and roadmaps are in your account, so you see them wherever you log in. Ticked topics stay in the browser you ticked them in.",
  },
];

export default function Questions() {
  return (
    <section
      aria-labelledby="questions"
      className="grid gap-x-16 gap-y-8 py-20 sm:py-28 lg:grid-cols-[1fr_1.15fr]"
    >
      <h2 id="questions" className="font-display text-display font-bold tracking-tight text-balance">
        Before you upload
      </h2>
      <div className="border-t border-border">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-5 text-body font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
              {question}
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="size-4 shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 6 5 5 5-5" />
              </svg>
            </summary>
            <p className="max-w-prose pb-6 text-body text-pretty text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
