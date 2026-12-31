import type { WorkProject } from "@/lib/work";

export default function CaseStudy({
  study,
}: {
  study: NonNullable<WorkProject["caseStudy"]>;
}) {
  return (
    <p className="work-case-study">
      {study.summary}{" "}
      <a href={study.url} target="_blank" rel="noopener noreferrer">
        {study.label}<span aria-hidden="true">&nbsp;↗</span>
      </a>
    </p>
  );
}
