import Steps from "./steps";
import UploadButton from "./upload-button";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-5 pb-10 font-sans sm:px-8">
      <main>
        <h1 className="pt-8 font-display text-hero font-bold sm:pt-10">
          Turn your syllabus <br className="hidden sm:block" />
          into a roadmap
        </h1>
        <div className="mt-7 mb-6 flex flex-col gap-x-12 gap-y-7 md:flex-row">
          <p className="max-w-sm text-subheading text-pretty text-muted">
            Upload your syllabus PDF and get every topic in it, point by point.
          </p>
          <UploadButton />
        </div>
        <Steps />
      </main>
    </div>
  );
}
