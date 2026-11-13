import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    quote:
      '"Building modern interfaces with React.js, focusing on reusable components, clean architecture, and responsive user experiences."',
    logoType: "react",
    variant: "neutral",
    gridClasses: "lg:col-span-2 lg:z-[2]",
    initialTransform: { x: 115, y: 38, rotation: -13 },
  },
  {
    id: 2,
    quote:
      '"Writing clean and maintainable JavaScript code while focusing on efficient logic, asynchronous operations, and better application performance."',
    logoType: "javascript",
    variant: "mint",
    gridClasses: "lg:col-span-2 lg:z-[1]",
    initialTransform: { x: -18, y: -18, rotation: 0 },
  },
  {
    id: 3,
    quote:
      '"Using TypeScript to build more reliable applications with better type safety, predictable code, and improved developer experience."',
    logoType: "typescript",
    variant: "neutral",
    gridClasses: "lg:col-span-2 lg:z-[2]",
    initialTransform: { x: -120, y: 32, rotation: 12 },
  },
  {
    id: 4,
    quote:
      '"Developing scalable backend solutions with Node.js and Express.js, integrating REST APIs, authentication, and database operations."',
    logoType: "node",
    variant: "mint",
    gridClasses: "lg:col-start-2 lg:col-span-2 lg:z-[4]",
    initialTransform: { x: 25, y: -145, rotation: -22 },
  },
  {
    id: 5,
    quote:
      '"Working with MongoDB to manage application data efficiently, design database structures, and build full-stack web applications."',
    logoType: "mongodb",
    variant: "mint",
    gridClasses: "lg:col-start-4 lg:col-span-2 lg:z-[3]",
    initialTransform: { x: -25, y: -135, rotation: 22 },
  },
];

const QuoteIcon = ({ isMint }) => (
  <svg
    className={`mb-6 block ${
      isMint
        ? "text-[var(--accent-primary)] opacity-35 dark:opacity-45"
        : "text-[var(--text-main)] opacity-15 dark:opacity-20"
    }`}
    width="36"
    height="28"
    viewBox="0 0 36 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.2 27.6C7.4 27.6 5.1 26.6 3.3 24.6C1.5 22.6 0.6 19.9 0.6 16.5C0.6 12.1 1.9 8.3 4.5 5.1C7.1 1.9 10.6 0.1 15 0L16.2 2.7C13.1 3.5 10.7 5 9 7.2C7.3 9.4 6.4 11.8 6.3 14.4C7.4 13.7 8.7 13.3 10.2 13.3C12.3 13.3 14 14 15.3 15.4C16.6 16.8 17.3 18.6 17.3 20.7C17.3 22.8 16.6 24.5 15.2 25.8C13.9 27 12.2 27.6 10.2 27.6ZM28.8 27.6C26 27.6 23.7 26.6 21.9 24.6C20.1 22.6 19.2 19.9 19.2 16.5C19.2 12.1 20.5 8.3 23.1 5.1C25.7 1.9 29.2 0.1 33.6 0L34.8 2.7C31.7 3.5 29.3 5 27.6 7.2C25.9 9.4 25 11.8 24.9 14.4C26 13.7 27.3 13.3 28.8 13.3C30.9 13.3 32.6 14 33.9 15.4C35.2 16.8 35.9 18.6 35.9 20.7C35.9 22.8 35.2 24.5 33.8 25.8C32.5 27 30.8 27.6 28.8 27.6Z"
      fill="currentColor"
    />
  </svg>
);

const BrandLogo = ({ type }) => {
  const logos = {
    react: {
      name: "React.js",
      symbol: "⚛",
      style: "text-[#61DAFB]",
    },
    javascript: {
      name: "JavaScript",
      symbol: "JS",
      style: "bg-[#F7DF1E] text-black rounded-sm px-2 py-0.5 text-lg",
    },
    typescript: {
      name: "TypeScript",
      symbol: "TS",
      style: "bg-[#3178C6] text-white rounded-sm px-2 py-0.5 text-lg",
    },
    node: {
      name: "Node.js",
      symbol: "⬡",
      style: "text-[#68A063]",
    },
    mongodb: {
      name: "MongoDB",
      symbol: "◉",
      style: "text-[#47A248]",
    },
  };

  const logo = logos[type];
  if (!logo) return null;

  return (
    <div className="inline-flex items-center gap-3 text-[var(--text-main)]">
      <span className={`text-2xl font-black leading-none ${logo.style}`}>
        {logo.symbol}
      </span>
      <span className="text-xl font-bold tracking-tight">{logo.name}</span>
    </div>
  );
};

const TrustCards = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023px)",
      },
      (context) => {
        const { isDesktop } = context.conditions;

        if (isDesktop) {
          cardsRef.current.forEach((card, index) => {
            if (!card) return;
            const { x, y, rotation } = testimonials[index].initialTransform;

            gsap.fromTo(
              card,
              { x, y, rotation },
              {
                x: 0,
                y: 0,
                rotation: 0,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: "top 80%",
                  end: "center 45%",
                  scrub: 1,
                },
              },
            );
          });
        } else {
          cardsRef.current.forEach((card) => {
            if (!card) return;
            gsap.set(card, { clearProps: "transform" });
          });
        }
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="overflow-hidden bg-[var(--bg-main)] px-5 py-16 text-[var(--text-main)] sm:px-8 lg:pt-24">
      <h2 className="mx-auto mb-12 text-center text-[clamp(2rem,5vw,4.25rem)] font-light tracking-[-0.02em] text-[var(--text-main)] lg:mb-[4.5rem]">
        Technologies I work with.
      </h2>

      <div
        ref={containerRef}
        className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-6 lg:grid-cols-6 lg:gap-7"
      >
        {testimonials.map((item, index) => {
          const isMint = item.variant === "mint";
          const surfaceStyle = isMint
            ? { background: "var(--bg-gradient)" }
            : { backgroundColor: "var(--bg-secondary)" };

          return (
            <article
              key={item.id}
              ref={(el) => (cardsRef.current[index] = el)}
              style={surfaceStyle}
              className={`flex min-h-[320px] flex-col justify-between rounded-[6px] border px-7 pb-7 pt-8 shadow-[0_10px_24px_rgba(25,25,25,0.05)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_45px_rgba(0,0,0,0.65)] lg:min-h-[410px] lg:px-[34px] lg:pb-8 lg:pt-9 lg:will-change-transform ${
                isMint
                  ? "border-[var(--border-light)] dark:border-[#1e3a2b]"
                  : "border-[var(--border-light)]"
              } ${item.gridClasses}`}
            >
              <div>
                <QuoteIcon isMint={isMint} />
                <p className="m-0 text-[1rem] font-normal leading-[1.55] text-[var(--text-secondary)] lg:text-[1.02rem]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-7">
                <div
                  className={`mb-5 h-px ${
                    isMint
                      ? "bg-[var(--border-light)] dark:bg-white/10"
                      : "bg-[var(--border-light)]"
                  }`}
                />
                <BrandLogo type={item.logoType} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default TrustCards;
