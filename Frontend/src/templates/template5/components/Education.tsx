import type { Education as EducationType } from "../types/portfolio";

interface EducationProps {
  education?: EducationType[];
}

function formatDate(value?: string | Date): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function Education({ education = [] }: EducationProps) {
  if (!education.length) return null;

  return (
    <section className="education-section section" id="education">
      <div className="education-container container">
        <h2 className="section-title">Education</h2>
        <div className="education-list">
          {education.map((item, i) => (
            <article className="education-item" key={item._id ?? `${item.institution}-${i}`}>
              <h3 className="education-degree">
                {item.degree} in {item.field}
              </h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-dates">
                {formatDate(item.startDate)} – {item.endDate ? formatDate(item.endDate) : "Present"}
              </p>
              {item.description && <p className="education-description">{item.description}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
