"use client";

/** Opens the file picker of the page's main upload button. */
export default function NavUpload() {
  return (
    <button
      type="button"
      onClick={() => document.getElementById("syllabus-file")?.click()}
      className="hidden cursor-pointer rounded-full bg-primary px-4 py-2 text-label font-medium text-on-primary hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:block"
    >
      Upload
    </button>
  );
}
