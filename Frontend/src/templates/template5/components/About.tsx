import type { Profile } from "../types/portfolio";

interface AboutProps {
  profile?: Profile;
}

export default function About({ profile }: AboutProps) {
  if (!profile?.bio) return null;

  return (
    <section className="about-section section" id="about">
      <div className="about-container container">
        <h2 className="section-title">About Me</h2>
        <div className="grid-about-container">
          {profile.imageUrl && (
            <div className="about-image-container">
              <img src={profile.imageUrl} alt={profile.name} />
            </div>
          )}
          <div className="about-content">
            <p>{profile.bio}</p>
            {!!profile.skills?.length && (
              <div className="about-skill">
                <h3>What I Do</h3>
                <ul>
                  {profile.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
