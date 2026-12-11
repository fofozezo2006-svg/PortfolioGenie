import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as portfolioApi from "../api/portfolioApi";
import type { Education, Profile, Project } from "../api/portfolioApi";
import styles from "../styles/PortfolioEditor.module.css";
import slugify from "slugify";
import { useLocation } from "react-router-dom";
import CreativeTemplate from "../templates/template1/CreativeTemplate";
import GlassTechTemplate from "../templates/template2/GlassTechTemplate";

type TemplateName = NonNullable<portfolioApi.PortfolioData["template"]>;

const templates = {
  creative: CreativeTemplate,
  "glass-tech": GlassTechTemplate,
};

// One preview URL per selected file.
const blobUrls = new WeakMap<File, string>();

const blobUrl = (file: File) => {
  if (!blobUrls.has(file)) {
    blobUrls.set(file, URL.createObjectURL(file));
  }

  return blobUrls.get(file)!;
};

type Draft = Project & {
  key: string;
  file?: File;
};

const emptyProfile: Profile = {
  name: "",
  jobTitle: "",
  bio: "",
  skills: [],
  githubProfile: "",
  linkedinProfile: "",
};

function Picture({
  file,
  saved,
  folder,
  alt,
}: {
  file?: File;
  saved?: string;
  folder: "profiles" | "projects";
  alt: string;
}) {
  const [local, setLocal] = useState<string>();

  useEffect(() => {
    if (!file) {
      setLocal(undefined);
      return;
    }

    const url = URL.createObjectURL(file);
    setLocal(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const src = local ?? portfolioApi.imageUrl(folder, saved);

  return src ? (
    <img
      className={folder === "profiles" ? styles.avatar : styles.shot}
      src={src}
      alt={alt}
    />
  ) : null;
}

export default function PortfolioEditor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [profileFile, setProfileFile] = useState<File>();

  const [ghUser, setGhUser] = useState("");
  const [generating, setGenerating] = useState(false);

  const [projects, setProjects] = useState<Draft[]>([]);
  const [education, setEducationList] = useState<Education[]>([]);

  const [savedTemplate, setSavedTemplate] = useState<TemplateName>();
  const [description, setDescription] = useState<string>();

  const [skill, setSkill] = useState("");
  const [status, setStatus] = useState("");

  const [busy, setBusy] = useState(Boolean(id));
  const [previewOnly, setPreviewOnly] = useState(false);

  // Populate the editor with portfolio data.
  const fill = (p: portfolioApi.Portfolio) => {
    setTitle(p.title);
    setSavedTemplate(p.template);
    setDescription(p.description);

    setProfile({
      ...emptyProfile,
      ...p.profile,
    });

    setProjects(
      (p.projects ?? []).map((x) => ({
        ...x,
        key: x._id ?? crypto.randomUUID(),
      }))
    );

    setEducationList(p.education ?? []);
    setProfileFile(undefined);
  };

  // Handle API errors.

  const fail = (e: any) => {
    setStatus(
      e.response?.data?.errors?.[0]?.msg ??
      e.response?.data?.message ??
      e.message
    );
  };

  // Fetch portfolio when editing an existing portfolio.
  useEffect(() => {
    if (!id) return;

    setBusy(true);

    portfolioApi
      .getPortfolio(id)
      .then((p) => {
        fill(p);
        setBusy(false);
      })
      .catch((e) => {
        console.log(e.response?.data);
        fail(e);
        setBusy(false);
      });
  }, [id]);

  // The prop takes priority over the saved template.
  const location = useLocation();
  const state = location.state;
  const template = state ?? savedTemplate;
  console.log(template);
  const Template = template
    ? templates[template as keyof typeof templates]
    : undefined;

  // Data passed to the selected template for live preview.
  const previewData = {
    title,
    description,
    education,

    profile: {
      ...profile,
      name: profile.name || "Your name",

      imageUrl: profileFile
        ? blobUrl(profileFile)
        : portfolioApi.imageUrl("profiles", profile.imageUrl),
    },

    projects: projects.map((p) => ({
      ...p,
      _id: p._id ?? p.key,

      image: p.file
        ? blobUrl(p.file)
        : portfolioApi.imageUrl("projects", p.image),
    })),
  };

  // Save or publish portfolio.
  const save = async (publish = false) => {
    if (!title.trim() || !profile.name.trim()) {
      return setStatus("Add a portfolio name and your name.");
    }

    if (
      projects.some(
        (p) => !p.title.trim() || !p.description.trim()
      )
    ) {
      return setStatus(
        "Each project needs a title and a description."
      );
    }

    if (
      education.some(
        (item) =>
          !item.institution.trim() ||
          !item.degree.trim() ||
          !item.field.trim() ||
          !item.startDate
      )
    ) {
      return setStatus(
        "Complete the required fields for each education record."
      );
    }

    setBusy(true);
    setStatus("Saving…");

    try {
      const data = {
        title,
        template,
        profile,
        education,
        projects: projects.map(({ key, file, ...p }) => p),
      };

      const images = {
        profile: profileFile,
        projects: projects.map((p) => p.file),
      };

      const saved = id
        ? await portfolioApi.updatePortfolio(id, data, images)
        : await portfolioApi.createPortfolio(data, images);

      fill(saved);

      if (publish) {
        await portfolioApi.publishPortfolio(saved._id);
      }

      navigate(`/portfolio/${slugify(title)}`, {
        replace: true,
      });
      setStatus(publish ? "Published" : "Saved");
    } catch (e: any) {
      console.log(e.response?.data);
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  // Update profile fields.
  const setField = (key: keyof Profile, value: string) => {
    setProfile((p) => ({
      ...p,
      [key]: value,
    }));
  };

  // Update project fields.
  const setProject = (key: string, patch: Partial<Draft>) => {
    setProjects((list) =>
      list.map((p) =>
        p.key === key ? { ...p, ...patch } : p
      )
    );
  };

  // Update education fields.
  const setEducation = (
    index: number,
    patch: Partial<Education>
  ) => {
    setEducationList((list) =>
      list.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      )
    );
  };

  // Add a skill.
  const addSkill = () => {
    const value = skill.trim();

    if (value && !profile.skills.includes(value)) {
      setProfile((p) => ({
        ...p,
        skills: [...p.skills, value],
      }));
    }

    setSkill("");
  };

  // Reusable profile input fields.
  const field = (
    key:
      | "name"
      | "jobTitle"
      | "bio"
      | "githubProfile"
      | "linkedinProfile",
    label: string
  ) => (
    <label>
      {label}

      {key === "bio" ? (
        <textarea
          rows={4}
          value={profile[key] ?? ""}
          onChange={(e) => setField(key, e.target.value)}
        />
      ) : (
        <input
          value={profile[key] ?? ""}
          onChange={(e) => setField(key, e.target.value)}
        />
      )}
    </label>
  );
  const importFromGithub = async () => {
    const username = ghUser.trim();
    if (!username) return setStatus("Enter a GitHub username.");

    setGenerating(true);
    setStatus("Reading your repos and writing project cards…");

    try {
      const generated = await portfolioApi.generateProjectsFromGithub(username);

      setProjects((list) => {
        const existing = new Set(list.map((p) => p.title.trim().toLowerCase()));
        const fresh = generated
          .filter((g) => !existing.has(g.title.trim().toLowerCase()))
          .map(
            (g) =>
              ({
                key: crypto.randomUUID(),
                title: g.title,
                description: g.description,
              }) as Draft
          );
        return [...list, ...fresh];
      });

      // Prefill the GitHub link if it's empty
      setProfile((p) =>
        p.githubProfile
          ? p
          : { ...p, githubProfile: `https://github.com/${username}` }
      );

      setStatus(
        `Added ${generated.length} project cards. Review and edit them, then save.`
      );
    } catch (e: any) {
      fail(e);
    } finally {
      setGenerating(false);
    }
  };
  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.bar}>
        <Link to="/dashboard" className={styles.dashboardButton}>
          ← Back to Dashboard
        </Link>

        <button
          disabled={busy}
          onClick={() => save()}
        >
          Save Changes
        </button>

        <button
          onClick={() => setPreviewOnly((v) => !v)}
        >
          {previewOnly ? "Edit" : "Preview"}
        </button>

        <button
          className={styles.primary}
          disabled={busy}
          onClick={() => save(true)}
        >
          Publish
        </button>

        <span role="status">{status}</span>
      </header>

      <main className={previewOnly ? styles.full : styles.split}>
        {/* ================= EDITOR ================= */}

        <section
          className={styles.editor}
          hidden={previewOnly}
        >
          <h1>Portfolio Editor</h1>

          {/* Portfolio details */}
          <label>
            Portfolio Name

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          {/* Personal information */}
          <h2>Personal Information</h2>

          {field("name", "Name")}
          {field("jobTitle", "Title")}
          {field("bio", "Bio")}

          {/* Profile image */}
          <h2>Profile Image</h2>

          <input
            type="file"
            accept="image/*"
            aria-label="Profile image"
            onChange={(e) =>
              setProfileFile(e.target.files?.[0])
            }
          />

          {/* Skills */}
          <h2>Skills</h2>

          <input
            placeholder="Add a skill"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill();
              }
            }}
          />

          <button
            type="button"
            onClick={addSkill}
          >
            + Add Skill
          </button>

          <div>
            {profile.skills.map((s) => (
              <button
                type="button"
                key={s}
                aria-label={`Remove ${s}`}
                onClick={() =>
                  setProfile((p) => ({
                    ...p,
                    skills: p.skills.filter(
                      (x) => x !== s
                    ),
                  }))
                }
              >
                {s} ×
              </button>
            ))}
          </div>

          {/* ================= PROJECTS ================= */}

          <h2>Projects</h2>
          
          <label>
            Generate from GitHub
            <input
              placeholder="GitHub username"
              value={ghUser}
              disabled={generating}
              onChange={(e) => setGhUser(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  importFromGithub();
                }
              }}
            />
          </label>

          <button
            type="button"
            disabled={generating || busy}
            onClick={importFromGithub}
          >
            {generating ? "Generating…" : "✨ Generate project cards with AI"}
          </button>

          {projects.map((p) => (
            <fieldset key={p.key}>
              <input
                placeholder="Project title"
                value={p.title}
                onChange={(e) =>
                  setProject(p.key, {
                    title: e.target.value,
                  })
                }
              />

              <textarea
                placeholder="Description"
                value={p.description}
                onChange={(e) =>
                  setProject(p.key, {
                    description: e.target.value,
                  })
                }
              />

              <label>
                Project Image

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setProject(p.key, {
                      file: e.target.files?.[0],
                    })
                  }
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  setProjects((list) =>
                    list.filter((x) => x.key !== p.key)
                  )
                }
              >
                Remove Project
              </button>
            </fieldset>
          ))}

          <button
            type="button"
            onClick={() =>
              setProjects((list) => [
                ...list,
                {
                  key: crypto.randomUUID(),
                  title: "",
                  description: "",
                } as Draft,
              ])
            }
          >
            + Add Project
          </button>

          {/* ================= EDUCATION ================= */}

          <h2>Education</h2>

          {education.map((item, index) => (
            <fieldset key={item._id ?? index}>
              <label>
                Institution

                <input
                  required
                  placeholder="University or institution"
                  value={item.institution}
                  onChange={(e) =>
                    setEducation(index, {
                      institution: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Degree

                <input
                  required
                  placeholder="Bachelor's Degree"
                  value={item.degree}
                  onChange={(e) =>
                    setEducation(index, {
                      degree: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Field of Study

                <input
                  required
                  placeholder="Computer Science"
                  value={item.field}
                  onChange={(e) =>
                    setEducation(index, {
                      field: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Start Date

                <input
                  required
                  type="date"
                  value={
                    item.startDate
                      ? String(item.startDate).slice(0, 10)
                      : ""
                  }
                  onChange={(e) =>
                    setEducation(index, {
                      startDate: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                End Date

                <input
                  type="date"
                  value={
                    item.endDate
                      ? String(item.endDate).slice(0, 10)
                      : ""
                  }
                  onChange={(e) =>
                    setEducation(index, {
                      endDate: e.target.value || undefined,
                    })
                  }
                />
              </label>

              <label>
                Description

                <textarea
                  rows={3}
                  placeholder="Describe your education..."
                  value={item.description ?? ""}
                  onChange={(e) =>
                    setEducation(index, {
                      description: e.target.value,
                    })
                  }
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  setEducationList((list) =>
                    list.filter((_, i) => i !== index)
                  )
                }
              >
                Remove Education
              </button>
            </fieldset>
          ))}

          <button
            type="button"
            onClick={() =>
              setEducationList((list) => [
                ...list,
                {
                  institution: "",
                  degree: "",
                  field: "",
                  startDate: "",
                  endDate: undefined,
                  description: "",
                },
              ])
            }
          >
            + Add Education
          </button>

          {/* ================= SOCIAL LINKS ================= */}

          <h2>Social Links</h2>

          {field("githubProfile", "GitHub")}
          {field("linkedinProfile", "LinkedIn")}
        </section>

        {/* ================= LIVE PREVIEW ================= */}

        <section
          className={styles.preview}
          aria-label="Live preview"
        >
          {Template ? (
            <div className={styles.frame}>
              <div className={styles.scroll}>
                <Template portfolio={previewData} />
              </div>
            </div>
          ) : (
            <article className={styles.card}>
              <Picture
                file={profileFile}
                saved={profile.imageUrl}
                folder="profiles"
                alt={profile.name}
              />

              <h2>{profile.name || "Your name"}</h2>

              <p>{profile.jobTitle || "Your title"}</p>

              {profile.bio && (
                <>
                  <h3>About Me</h3>
                  <p>{profile.bio}</p>
                </>
              )}

              {profile.skills.length > 0 && (
                <>
                  <h3>Skills</h3>
                  <p>{profile.skills.join(", ")}</p>
                </>
              )}

              {/* Projects preview */}
              {projects.length > 0 && (
                <h3>Projects</h3>
              )}

              {projects.map((p) => (
                <div
                  key={p.key}
                  className={styles.project}
                >
                  <Picture
                    file={p.file}
                    saved={p.image}
                    folder="projects"
                    alt={p.title}
                  />

                  <strong>
                    {p.title || "Untitled project"}
                  </strong>

                  <p>{p.description}</p>
                </div>
              ))}

              {/* Education preview */}
              {education.length > 0 && (
                <h3>Education</h3>
              )}

              {education.map((item, index) => (
                <div key={index}>
                  <strong>
                    {item.degree || "Degree"}
                  </strong>

                  <p>
                    {item.field}
                    {item.institution
                      ? ` — ${item.institution}`
                      : ""}
                  </p>

                  <p>
                    {item.startDate
                      ? String(item.startDate).slice(0, 10)
                      : ""}
                    {item.endDate
                      ? ` - ${String(item.endDate).slice(0, 10)}`
                      : " - Present"}
                  </p>

                  {item.description && (
                    <p>{item.description}</p>
                  )}
                </div>
              ))}

              {/* Social links */}
              <h3>Social Links</h3>

              <p>
                {profile.githubProfile && (
                  <a
                    href={profile.githubProfile}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                )}

                {" "}

                {profile.linkedinProfile && (
                  <a
                    href={profile.linkedinProfile}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                )}
              </p>
            </article>
          )}
        </section>
      </main>
    </div>
  );
}