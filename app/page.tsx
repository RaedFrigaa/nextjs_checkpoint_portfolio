import Image from "next/image";

export const dynamic = "force-dynamic";

export default function Home() {
  const renderedAt = new Date().toLocaleString();

  return (
    <section className="card">
      <div className="intro">
        <Image
          src="/profile.svg"
          alt="Profile illustration"
          width={120}
          height={120}
          priority
        />
        <div>
          <h1>Hi, I&apos;m Raed.</h1>
          <p className="muted">
            Full-stack developer building clean and useful web experiences.
          </p>
          <p>
            This portfolio is built with Next.js app routing, styled components,
            and optimized images.
          </p>
        </div>
      </div>
      <p className="muted">Server rendered at: {renderedAt}</p>
    </section>
  );
}
