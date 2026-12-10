import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as portfolioApi from "../api/portfolioApi";
import type { Education, Profile, Project } from "../api/portfolioApi";
import styles from "../styles/PortfolioEditor.module.css";
// adjust "../templates" if this page lives somewhere else
import ModernTemplate from "../templates/template1/ModernTemplate";
import CreativeTemplate from "../templates/template2/CreativeTemplate";
import WarmEditorialTemplate from "../templates/template3/WarmEditorialTemplate";
import GlassTechTemplate from "../templates/template4/GlassTechTemplate";
import Space from "../templates/template5/Space";

type TemplateName = NonNullable<portfolioApi.PortfolioData["template"]>;

const templates = {
  modern: ModernTemplate,
  creative: CreativeTemplate,
  "warm-editorial": WarmEditorialTemplate,
  "glass-tech": GlassTechTemplate,
  space: Space
};

// one preview URL per selected file, so typing doesn't create new ones
const blobUrls = new WeakMap<File, string>();
const blobUrl = (file: File) => {
  if (!blobUrls.has(file)) blobUrls.set(file, URL.createObjectURL(file));
  return blobUrls.get(file)!;
};

type Draft = Project & { key: string; file?: File };
const emptyProfile: Profile = { name: "", jobTitle: "", bio: "", skills: [], githubProfile: "", linkedinProfile: "" };

function Picture({ file, saved, folder, alt }: { file?: File; saved?: string; folder: "profiles" | "projects"; alt: string }) {
  const [local, setLocal] = useState<string>();
  useEffect(() => {
    if (!file) return setLocal(undefined);
    const url = URL.createObjectURL(file);
    setLocal(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const src = local ?? portfolioApi.imageUrl(folder, saved);
  return src ? <img className={folder === "profiles" ? styles.avatar : styles.shot} src={src} alt={alt} /> : null;
}

export default function PortfolioEditor({ templateName }: { templateName:any   }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [profileFile, setProfileFile] = useState<File>();
  const [projects, setProjects] = useState<Draft[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [savedTemplate, setSavedTemplate] = useState<TemplateName>();
  const [description, setDescription] = useState<string>();
  const [skill, setSkill] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(Boolean(id));
  const [previewOnly, setPreviewOnly] = useState(false);

  const fill = (p: portfolioApi.Portfolio) => {
    setTitle(p.title);
    setSavedTemplate(p.template);
    setDescription(p.description);
    setProfile({ ...emptyProfile, ...p.profile });
    setProjects((p.projects ?? []).map((x) => ({ ...x, key: x._id ?? crypto.randomUUID() })));
    setEducation(p.education ?? []);
    setProfileFile(undefined);
  };
  const fail = (e: any) =>
    setStatus(e.response?.data?.errors?.[0]?.msg ?? e.response?.data?.message ?? e.message);

  useEffect(() => {
    if (!id) return;
    setBusy(true);
    // stay disabled if loading fails, so a blank form can't overwrite saved data
    portfolioApi.getPortfolio(id).then((p) => { fill(p); setBusy(false); }).catch(fail);
  }, [id]);

  // the prop wins; otherwise keep the portfolio's saved template
  const template = templateName ?? savedTemplate;
  const Template = template ? templates[template] : undefined;
  const previewData = {
    title,
    description,
    education,
    profile: {
      ...profile,
      name: profile.name || "Your name",
      imageUrl: profileFile ? blobUrl(profileFile) : portfolioApi.imageUrl("profiles", profile.imageUrl),
    },
    projects: projects.map((p) => ({
      ...p,
      _id: p._id ?? p.key,
      image: p.file ? blobUrl(p.file) : portfolioApi.imageUrl("projects", p.image),
    })),
  };

  const save = async (publish = false) => {
    if (!title.trim() || !profile.name.trim()) return setStatus("Add a portfolio name and your name.");
    if (projects.some((p) => !p.title.trim() || !p.description.trim()))
      return setStatus("Each project needs a title and a description.");
    setBusy(true);
    setStatus("Saving…");
    try {
      const data = { title, template, profile, education, projects: projects.map(({ key, file, ...p }) => p) };
      const images = { profile: profileFile, projects: projects.map((p) => p.file) };
      const saved = id
        ? await portfolioApi.updatePortfolio(id, data, images)
        : await portfolioApi.createPortfolio(data, images);
      fill(saved);
      if (!id) navigate(`/portfolios/${saved._id}/edit`, { replace: true });
      if (publish) await portfolioApi.publishPortfolio(saved._id);
      setStatus(publish ? "Published" : "Saved");
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const setField = (key: keyof Profile, value: string) => setProfile((p) => ({ ...p, [key]: value }));
  const setProject = (key: string, patch: Partial<Draft>) =>
    setProjects((list) => list.map((p) => (p.key === key ? { ...p, ...patch } : p)));
  const addSkill = () => {
    const value = skill.trim();
    if (value && !profile.skills.includes(value))
      setProfile((p) => ({ ...p, skills: [...p.skills, value] }));
    setSkill("");
  };
  const field = (key: "name" | "jobTitle" | "bio" | "githubProfile" | "linkedinProfile", label: string) => (
    <label>
      {label}
      {key === "bio" ? (
        <textarea rows={4} value={profile[key] ?? ""} onChange={(e) => setField(key, e.target.value)} />
      ) : (
        <input value={profile[key] ?? ""} onChange={(e) => setField(key, e.target.value)} />
      )}
    </label>
  );

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <Link to="/portfolios">← My Portfolios</Link>
        <button disabled={busy} onClick={() => save()}>Save Changes</button>
        <button onClick={() => setPreviewOnly((v) => !v)}>{previewOnly ? "Edit" : "Preview"}</button>
        <button className={styles.primary} disabled={busy} onClick={() => save(true)}>Publish</button>
        <span role="status">{status}</span>
      </header>

      <main className={previewOnly ? styles.full : styles.split}>
        <section className={styles.editor} hidden={previewOnly}>
          <h1>Portfolio Editor</h1>
          <label>Portfolio Name<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>

          <h2>Personal information</h2>
          {field("name", "Name")}
          {field("jobTitle", "Title")}
          {field("bio", "Bio")}

          <h2>Profile image</h2>
          <input type="file" accept="image/*" aria-label="Profile image" onChange={(e) => setProfileFile(e.target.files?.[0])} />

          <h2>Skills</h2>
          <input placeholder="Add a skill" value={skill} onChange={(e) => setSkill(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSkill()} />
          <button onClick={addSkill}>+ Add Skill</button>
          <div>
            {profile.skills.map((s) => (
              <button key={s} aria-label={`Remove ${s}`}
                onClick={() => setProfile((p) => ({ ...p, skills: p.skills.filter((x) => x !== s) }))}>{s} ×</button>
            ))}
          </div>

          <h2>Projects</h2>
          {projects.map((p) => (
            <fieldset key={p.key}>
              <input placeholder="Project title" value={p.title} onChange={(e) => setProject(p.key, { title: e.target.value })} />
              <textarea placeholder="Description" value={p.description} onChange={(e) => setProject(p.key, { description: e.target.value })} />
              <label>Project image<input type="file" accept="image/*" onChange={(e) => setProject(p.key, { file: e.target.files?.[0] })} /></label>
              <button onClick={() => setProjects((list) => list.filter((x) => x.key !== p.key))}>Remove project</button>
            </fieldset>
          ))}
          <button onClick={() => setProjects((l) => [...l, { key: crypto.randomUUID(), title: "", description: "" }])}>+ Add Project</button>

          <h2>Social links</h2>
          {field("githubProfile", "GitHub")}
          {field("linkedinProfile", "LinkedIn")}
        </section>

        <section className={styles.preview} aria-label="Live preview">
          {Template ? (
            <div className={styles.frame}>
              <div className={styles.scroll}>
                <Template portfolio={previewData} />
              </div>
            </div>
          ) : (
          <article className={styles.card}>
            <Picture file={profileFile} saved={profile.imageUrl} folder="profiles" alt={profile.name} />
            <h2>{profile.name || "Your name"}</h2>
            <p>{profile.jobTitle || "Your title"}</p>
            {profile.bio && <><h3>About Me</h3><p>{profile.bio}</p></>}
            {profile.skills.length > 0 && <><h3>Skills</h3><p>{profile.skills.join(", ")}</p></>}
            {projects.length > 0 && <h3>Projects</h3>}
            {projects.map((p) => (
              <div key={p.key} className={styles.project}>
                <Picture file={p.file} saved={p.image} folder="projects" alt={p.title} />
                <strong>{p.title || "Untitled project"}</strong>
                <p>{p.description}</p>
              </div>
            ))}
            <h3>Social Links</h3>
            <p>
              {profile.githubProfile && <a href={profile.githubProfile} target="_blank" rel="noreferrer">GitHub </a>}
              {profile.linkedinProfile && <a href={profile.linkedinProfile} target="_blank" rel="noreferrer">LinkedIn</a>}
            </p>
          </article>
          )}
        </section>
      </main>
    </div>
  );
}
