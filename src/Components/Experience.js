import React from "react";

const experiences = [
  {
    company: "FluvoSoft",
    role: "Junior Product Manager",
    location: "",
    period: "September 2025 — Present",
    url: "https://www.linkedin.com/company/fluvo-soft",
    points: [
      "Shaping product roadmaps and priorities for FluvoSoft's in-house apps and automation products.",
      "Working with engineering and design to define features, specs, and release plans.",
      "Tracking user feedback and product metrics to guide iterations.",
    ],
  },
  {
    company: "UIU Developers Hub",
    role: "Frontend Instructor",
    location: "",
    period: "February 2024 — Present",
    url: "",
    points: [
      "Coordinated frontend course projects, ensuring adherence to coding standards and best practices.",
      "Conducted comprehensive code reviews and project analyses, identifying and resolving issues in students' frontend implementations.",
    ],
  },
  {
    company: "AKINO",
    role: "Founder",
    location: "Bangladesh",
    period: "April 2026 — September 2026",
    url: "https://www.akino.store",
    linkLabel: "akino.store",
    points: [
      "Founded AKINO — a Bangladesh-based premium men's fashion and clothing brand (akino.store).",
      "Built the label from zero to ৳152,000 brand valuation through product design, e-commerce, and customer growth.",
      "Product lines include oversized drop-shoulder tees, couple sets, women's wear, and summer essentials.",
    ],
  },
  {
    company: "Bangladesh Military Museum",
    role: "Software Consultant",
    location: "",
    period: "February 2026 — March 2026",
    url: "",
    points: [
      "Identified and resolved bugs in VR gaming applications to improve overall stability and user experience.",
      "Reduced software latency and application startup time through performance optimization.",
      "Identified and fixed website security vulnerabilities to improve system security.",
      "Resolved QR code redirection and routing issues to ensure reliable user access.",
    ],
  },
  {
    company: "R3",
    role: "Mid level Blockchain Developer",
    location: "",
    period: "September 2025 — February 2026",
    url: "https://www.linkedin.com/company/r3cev-llc",
    points: [
      "Building distributed ledger solutions and smart contract workflows on Corda.",
      "Designing secure transaction flows and integrations with enterprise systems.",
      "Improving performance and reliability across blockchain services.",
    ],
  },
  {
    company: "BD Calling IT Ltd",
    role: "Software Engineer I",
    location: "",
    period: "April 2025 — September 2025",
    url: "https://www.linkedin.com/company/bdcallingitltd",
    points: [
      "Implemented cost-effective solutions, resulting in a 20% reduction in project expenses.",
      "Streamlined project workflows, enhancing overall efficiency by 25%.",
      "Led a team of 20 people in delivering a complex engineering project on time and within budget.",
      "Interviewed 250+ candidates to build the team.",
    ],
  },
  {
    company: "Hyperlink InfoSystem",
    role: "Software Engineer Intern",
    location: "",
    period: "August 2024 — April 2025",
    url: "https://www.linkedin.com/company/hyperlinkinfosystem",
    points: [
      "Managed project timelines, reducing delivery times by 30%.",
      "Spearheaded the adoption of cutting-edge engineering software, improving project accuracy by 15%.",
      "Collaborated with cross-functional teams, enhancing project success rates by 10%.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-white min-h-screen flex flex-col items-center justify-center"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            Professional Experience
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            As a <span className="font-semibold">Blockchain Developer in Bangladesh</span>, I&apos;ve worked with{" "}
            <span className="font-semibold">R3</span> and{" "}
            <span className="font-semibold">FluvoSoft</span>, and founded{" "}
            <a
              href="https://www.akino.store"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              AKINO
            </a>
            , growing a Bangladesh clothing brand from ৳0 to ৳152k valuation.
          </p>
        </div>

        <ol className="relative border-s border-gray-200">
          {experiences.map((exp, idx) => (
            <li key={idx} className="ms-6 mb-10">
              <span className="absolute -start-3 mt-1.5 h-6 w-6 rounded-full bg-green-600 ring-4 ring-white" />
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-black">
                      {exp.role}
                    </h3>
                    <p className="text-gray-700 flex items-center gap-3 flex-wrap">
                      <span>
                        {exp.company}
                        {exp.location ? ` • ${exp.location}` : ""}
                      </span>
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 border border-blue-200 hover:bg-blue-100"
                          title={exp.linkLabel || "View on LinkedIn"}
                        >
                          {exp.linkLabel || "LinkedIn"}{" "}
                          <span aria-hidden>↗</span>
                        </a>
                      ) : null}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-4 list-disc ps-5 space-y-2 text-gray-700">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
