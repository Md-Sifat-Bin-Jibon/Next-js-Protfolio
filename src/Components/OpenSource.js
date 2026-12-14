import React from "react";
import { FaGithub, FaStar, FaCodeBranch, FaUsers } from "react-icons/fa";
import data from "@/data/openSource.json";

const icons = { Stars: FaStar, Forks: FaCodeBranch, Contributors: FaUsers };

const OpenSource = () => (
  <section
    id="open-source"
    className="py-20 bg-white"
    aria-label="Open Source Contributions"
  >
    <div className="container mx-auto px-6 max-w-6xl">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-black">
          Open Source Contributions
        </h2>
        <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
          Projects I build and maintain in the open.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
        {data.projects.map((p) => (
          <article
            key={p.name}
            className="w-full md:col-span-2 max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-[#dfb425] transition-all"
            itemScope
            itemType="https://schema.org/SoftwareSourceCode"
          >
            <meta itemProp="codeRepository" content={p.url} />
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-black flex items-center gap-2" itemProp="name">
                  <FaGithub aria-hidden /> {p.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{p.role}</p>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
              >
                View on GitHub ↗
              </a>
            </div>
            <p className="mt-4 text-gray-700" itemProp="description">
              {p.description}
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {p.stats.map((s) => {
                const Icon = icons[s.label];
                return (
                  <div key={s.label} className="rounded-xl bg-gray-50 border border-gray-100 py-3 text-center">
                    <div className="flex items-center justify-center gap-1.5 text-xl font-bold text-black">
                      {Icon && <Icon className="text-[#dfb425]" size={16} aria-hidden />}
                      {s.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={data.githubProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
        >
          <FaGithub aria-hidden /> More on my GitHub ↗
        </a>
      </div>
    </div>
  </section>
);

export default OpenSource;
