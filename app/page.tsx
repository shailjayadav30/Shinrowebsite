import CreateLink from "./create-link";
import Example from "./landing/example";
import Footer from "./landing/footer";
import Questions from "./landing/questions";
import Spaces from "./landing/spaces";
import Steps from "./landing/steps";

export default function Home() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 font-sans sm:px-8">
        <h1 className="pt-8 font-display text-hero font-bold sm:pt-10">
          Turn your syllabus <br className="hidden sm:block" />
          into a roadmap
        </h1>
        <div className="mt-7 mb-6 flex flex-col gap-x-12 gap-y-7 md:flex-row">
          <p className="max-w-sm text-subheading text-pretty text-muted">
            Upload your syllabus PDF and get every topic in it, point by point.
          </p>
          <CreateLink />
        </div>
        <Steps />
        <Example />
        <Spaces />
        <Questions />
        <section
          aria-labelledby="start"
          className="mb-20 flex flex-wrap items-end justify-between gap-x-12 gap-y-7 border-t-2 border-foreground pt-10 sm:mb-28"
        >
          <h2
            id="start"
            className="max-w-2xl font-display text-display font-bold tracking-tight text-balance"
          >
            Start with the syllabus you already have
          </h2>
          <CreateLink />
        </section>
      </main>
      <Footer />
    </>
  );
}
