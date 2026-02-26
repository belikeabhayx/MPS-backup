'use client';

import React, { useEffect, useState } from 'react';

interface Heading {
  id: string;
  text: string;
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll('.blog-content h1, .blog-content h2, .blog-content h3')
    );

    const parsedHeadings = elements.map((el, index) => {
      if (!el.id) {
        const textId = el.textContent
          ?.toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '');

        el.id = textId ? `heading-${textId}` : `heading-${index}`;
      }

      return {
        id: el.id,
        text: el.textContent || '',
      };
    });

    setHeadings(parsedHeadings);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (!element) return;

    const y = element.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  if (!headings.length) {
    return <p className="text-sm text-gray-500">No headings found.</p>;
  }

  return (
    <div className="flex flex-col gap-3 text-md text-[#263586]">
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          onClick={(e) => handleClick(e, heading.id)}
          className="hover:text-black transition-colors leading-tight"
        >
          {heading.text}
        </a>
      ))}
    </div>
  );
}
