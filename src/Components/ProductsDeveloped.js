import React from "react";
import data from "@/data/products.json";

const ProductsDeveloped = () => {
  const { company, products, playDeveloperUrl } = data;

  return (
    <section
      id="products"
      className="py-20 bg-gray-50"
      aria-label="Products Developed"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black" itemProp="name">
            Products Developed
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            Apps and tools built at{" "}
            <a
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              {company.name}
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <article
              key={p.name}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-[#dfb425] transition-all"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/SoftwareApplication"
            >
              <meta itemProp="position" content={i + 1} />
              <meta itemProp="url" content={p.links[0].url} />
              <meta itemProp="applicationCategory" content={p.type} />
              <span className="self-start text-xs font-semibold px-2.5 py-1 rounded-full bg-[#dfb425]/15 text-[#8a6d0f] border border-[#dfb425]/40">
                {p.type}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-black" itemProp="name">
                {p.name}
              </h3>
              <p className="mt-2 text-gray-600 flex-1" itemProp="description">
                {p.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} on ${l.label}`}
                    className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 border border-blue-200 hover:bg-blue-100"
                  >
                    {l.label} <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={playDeveloperUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            See all FluvoSoft apps on Google Play ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductsDeveloped;
