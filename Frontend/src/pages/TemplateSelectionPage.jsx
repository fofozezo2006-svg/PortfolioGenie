import { Component, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Col, Container, Modal, Row, Spinner } from 'react-bootstrap';
import './TemplateSelectionPage.css';

// Mock templates, used only when no real template files are found.
const DEFAULT_TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    tag: 'Popular',
    description:
      'Professional layout with a strong hero section, skill badges, and structured project cards.',
    features: ['Strong hero section', 'Skill badges', 'Structured project cards'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    tag: 'Clean',
    description:
      'Clean, distraction-free layout with generous whitespace and typography-focused design.',
    features: ['Generous whitespace', 'Typography-focused', 'Single-column reading'],
  },
  {
    id: 'creative',
    name: 'Creative',
    tag: 'Bold',
    description:
      'Bold editorial typography, distinctive asymmetric sections, and expressive color accents.',
    features: ['Editorial headlines', 'Asymmetric sections', 'Expressive color accents'],
  },
];

// Picks up src/templates/template*/*Template.jsx at build time (one per folder).
// A template can override its card text with `export const templateMeta = {...}`.
const templateModules = import.meta.glob('../templates/template*/*Template.jsx', { eager: true });

const DETECTED_TEMPLATES = Object.entries(templateModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, module]) => {
    const [folder, file] = path.split('/').slice(-2);
    const exportName = file.replace('.jsx', '');
    const name = exportName.replace(/Template$/, '').replace(/([a-z0-9])([A-Z])/g, '$1 $2') || folder;
    const slug = name.toLowerCase();
    return {
      description: `The ${name} portfolio layout.`,
      features: [],
      ...DEFAULT_TEMPLATES.find((mock) => mock.id === slug),
      id: folder,
      slug,
      name,
      component: module.default ?? module[exportName],
      ...module.templateMeta,
    };
  })
  .filter((template) => template.component);

const AVAILABLE_TEMPLATES = DETECTED_TEMPLATES.length ? DETECTED_TEMPLATES : DEFAULT_TEMPLATES;

// Placeholder data for previews. Match these field names to what the real templates read.
const SAMPLE_PORTFOLIO = {
  personalInfo: {
    fullName: 'Alex Morgan',
    title: 'Full-Stack Developer',
    bio: 'I build fast, accessible web applications and enjoy turning rough ideas into useful tools.',
    email: 'alex@example.com',
    location: 'Cairo, Egypt',
  },
  socialLinks: {
    github: 'https://github.com/example',
    linkedin: 'https://linkedin.com/in/example',
    website: 'https://example.com',
  },
  skills: ['React', 'JavaScript', 'Node.js', 'CSS'],
  projects: [
    {
      id: 1,
      name: 'Task Tracker',
      description: 'A shared to-do board for small teams.',
      technologies: ['React', 'Node.js'],
      githubUrl: 'https://github.com/example/task-tracker',
      liveUrl: 'https://example.com',
    },
    {
      id: 2,
      name: 'Weather Now',
      description: 'A five-day forecast with saved cities.',
      technologies: ['JavaScript', 'CSS'],
      githubUrl: 'https://github.com/example/weather-now',
      liveUrl: 'https://example.com',
    },
  ],
};

// Width in px at which a real template is laid out before being scaled down.
const PREVIEW_WIDTH = 1200;

// Each wireframe is a list of CSS blocks; their layout lives in the stylesheet.
const WIREFRAME_BLOCKS = {
  modern: ['nav', 'hero', 'cta', 'badge b1', 'badge b2', 'badge b3', 'project p1', 'project p2', 'project p3'],
  minimal: ['title', 'subtitle', 'rule', 'line l1', 'line l2', 'line l3'],
  creative: ['headline h1', 'headline h2', 'circle', 'panel', 'line l1', 'line l2', 'strip'],
};

function Wireframe({ id, large }) {
  const layout = WIREFRAME_BLOCKS[id] ? id : 'modern';
  return (
    <div className={`wireframe wireframe-${layout}${large ? ' wireframe-large' : ''}`} aria-hidden="true">
      <div className="wf-bar">
        <span />
        <span />
        <span />
      </div>
      <div className="wf-body">
        {WIREFRAME_BLOCKS[layout].map((block) => (
          <i key={block} className={`wf-${block.replace(' ', ' wf-')}`} />
        ))}
      </div>
    </div>
  );
}

// Thumbnails are scaled down; the modal (`large`) renders at full size and scrolls.
function LivePreview({ template: TemplateComponent, large }) {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    // Keeps links and buttons inside the thumbnail from being clicked or focused.
    canvasRef.current.inert = true;
    if (large) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / PREVIEW_WIDTH);
    });
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, [large]);

  return (
    <div
      ref={frameRef}
      className={`tsp-live${large ? ' tsp-live-large' : ''}`}
      tabIndex={large ? 0 : undefined}
    >
      <div
        ref={canvasRef}
        className="tsp-live-canvas"
        style={large ? undefined : { width: PREVIEW_WIDTH, transform: `scale(${scale})` }}
      >
        <TemplateComponent portfolio={SAMPLE_PORTFOLIO} />
      </div>
    </div>
  );
}

// If a team template throws, show its wireframe instead of crashing the whole page.
class PreviewBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function TemplatePreview({ template, large = false }) {
  const wireframe = <Wireframe id={template.slug ?? template.id} large={large} />;
  if (!template.component) return wireframe;
  return (
    <PreviewBoundary key={template.id} fallback={wireframe}>
      <LivePreview template={template.component} large={large} />
    </PreviewBoundary>
  );
}

function LoadingLabel({ loading, children }) {
  if (!loading) return children;
  return (
    <>
      <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />
      Creating…
    </>
  );
}

function TemplateSelectionPage({ templates = AVAILABLE_TEMPLATES }) {
  const navigate = useNavigate();
  const timerRef = useRef(null);
  const [creatingId, setCreatingId] = useState(null);
  const [preview, setPreview] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const isCreating = creatingId !== null;

  // Cancel the pending redirect if the user leaves the page first.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const chooseTemplate = (templateId) => {
    if (isCreating) return;
    setCreatingId(templateId);
    // Simulated create request. Replace with the real API call later.
    timerRef.current = setTimeout(() => {
      navigate('/dashboard/portfolios/new-portfolio-1/edit', { state: { templateId } });
    }, 900);
  };

  const openPreview = (template) => {
    setPreview(template);
    setShowPreview(true);
  };

  return (
    <div className="template-selection-page">
      <Container className="py-4 py-md-5">
        <header className="tsp-header">
          <Link to="/dashboard/portfolios" className="tsp-back">
            ← Back to My Portfolios
          </Link>
          <h1>Create a New Portfolio</h1>
          <p>Choose a design template to get started.</p>
        </header>

        {templates.length === 0 && <p>No templates are available yet.</p>}

        <Row className="g-4">
          {templates.map((template) => (
            <Col key={template.id} xs={12} md={6} lg={4}>
              <article className="template-card">
                <TemplatePreview template={template} />
                <div className="template-card-body">
                  <div className="template-title-row">
                    <h2>{template.name}</h2>
                    {template.tag && (
                      <span className={`template-tag tag-${template.slug ?? template.id}`}>{template.tag}</span>
                    )}
                  </div>
                  <p>{template.description}</p>
                  <ul>
                    {template.features?.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="template-actions">
                    <Button
                      variant="retro-primary"
                      disabled={isCreating}
                      onClick={() => chooseTemplate(template.id)}
                    >
                      <LoadingLabel loading={creatingId === template.id}>Choose Template</LoadingLabel>
                    </Button>
                    <Button
                      variant="retro-secondary"
                      disabled={isCreating}
                      onClick={() => openPreview(template)}
                      aria-label={`Preview ${template.name} template`}
                    >
                      Preview
                    </Button>
                  </div>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>

      <Modal
        show={showPreview}
        onHide={() => !isCreating && setShowPreview(false)}
        dialogClassName="retro-template-modal"
        size="xl"
        fullscreen="lg-down"
        centered
        aria-labelledby="template-preview-title"
      >
        {preview && (
          <>
            <Modal.Header closeButton={!isCreating}>
              <Modal.Title id="template-preview-title">{preview.name} template</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <TemplatePreview template={preview} large />
              <p className="mt-3 mb-0">{preview.description}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="retro-secondary"
                disabled={isCreating}
                onClick={() => setShowPreview(false)}
              >
                Close
              </Button>
              <Button
                variant="retro-primary"
                disabled={isCreating}
                onClick={() => chooseTemplate(preview.id)}
              >
                <LoadingLabel loading={creatingId === preview.id}>Use This Template</LoadingLabel>
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
}

export default TemplateSelectionPage;
