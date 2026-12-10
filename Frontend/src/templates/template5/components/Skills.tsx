interface SkillsProps {
  skills?: string[];
}

// The original nav linked to #skills but had no such section; this adds it.
export default function Skills({ skills = [] }: SkillsProps) {
  if (!skills.length) return null;

  return (
    <section className="skills-section section" id="skills">
      <div className="skills-container container">
        <h2 className="section-title">Skills</h2>
        <ul className="skills-list">
          {skills.map((skill) => (
            <li key={skill} className="skill-tag">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
