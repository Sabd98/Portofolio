"use client";

import { type CSSProperties, useRef } from "react";
import { gsap, useGSAP } from "@/common/lib/gsap";
import { quoteInfo } from "../data/about";

const words = `“${quoteInfo.text}”`.split(" ");

// GSAP moves `--ink` instead of the colour itself, so the words still follow a theme change.
const wordStyle = {
  "--ink": "100%",
  color: "color-mix(in srgb, var(--foreground) var(--ink), var(--muted-foreground))",
} as CSSProperties;

export const Quote = () => {
  const quoteRef = useRef<HTMLQuoteElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-word]",
          { "--ink": "0%" },
          {
            "--ink": "100%",
            ease: "none",
            stagger: 0.5,
            scrollTrigger: {
              trigger: quoteRef.current,
              start: "top 90%",
              end: "center center",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: quoteRef },
  );

  return (
    <figure className="mx-auto mt-24 max-w-4xl text-center md:mt-32">
      <blockquote ref={quoteRef} className="text-h2 font-normal tracking-tight text-balance italic">
        <span className="sr-only">{quoteInfo.text}</span>
        <span aria-hidden>
          {words.map((word, index) => (
            <span key={index} data-word style={wordStyle}>
              {word}{" "}
            </span>
          ))}
        </span>
      </blockquote>
      <figcaption className="mt-4 text-muted-foreground">{quoteInfo.author}</figcaption>
    </figure>
  );
};
