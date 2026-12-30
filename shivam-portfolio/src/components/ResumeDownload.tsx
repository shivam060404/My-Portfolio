import { FileDown } from "lucide-react";

export function ResumeDownload() {
  return (
    <a
      className="btn resume-download"
      href="/resume.pdf"
      download="Shivam_Kumar_Resume.pdf"
    >
      <FileDown aria-hidden="true" /> Download Résumé
    </a>
  );
}
