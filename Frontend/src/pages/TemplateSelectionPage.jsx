import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Col, Container, Row, Spinner } from 'react-bootstrap';
import './TemplateSelectionPage.css';

// A glob (not a plain import) so a missing image shows the placeholder instead of breaking the build.
const covers = import.meta.glob('../assets/{creative-dark,glasstech}.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

const findCover = (id) =>
  Object.entries(covers).find(([path]) => path.includes(`/${id}.`))?.[1];

const TEMPLATES = [
  {
    id: 'creative',
    name: 'Creative Dark',
    tag: 'Popular',
    description:
      'Developer-focused dark slate theme with cyan accents, interactive skill badges, and a structured education timeline.',
    features: [
      'Deep slate dark mode (#0F172A)',
      'Cyan highlights & skill badges',
      'Vertical education timeline',
    ],
    coverImage: findCover('creative-dark'),
  },
  {
    id: 'glass-tech',
    name: 'GlassTech',
    tag: 'Modern',
    description:
      'Frosted-glass UI layered over a cool-mist gradient with smooth hover lifts and subtle ambient motion.',
    features: [
      'Frosted backdrop-filter cards',
      'Soft cool-mist gradient',
      'Subtle hover & float motion',
    ],
    coverImage: findCover('glasstech'),
  },
];

function TemplateSelectionPage() {
  const navigate = useNavigate();
  const timerRef = useRef(null);
  const [creatingId, setCreatingId] = useState(null);
  const isCreating = creatingId !== null;

  // Cancel the pending redirect if the user leaves the page first.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const chooseTemplate = (templateId) => {
    console.log(templateId);
    if (isCreating) return;
    setCreatingId(templateId);
    // Simulated create request. Replace with the real API call later.
    timerRef.current = setTimeout(() => {
    navigate("/dashboard/portfolios/edit", {
    state: templateId,
  });
    }, 900);
  };

  return (
    <div className="template-selection-page">
      <Container className="py-4 py-md-5">
        <header className="tsp-header">
          <Link to="/dashboard" className="dashboardButton">
            ← Back to Dashboard
          </Link>
          <h1>Create a New Portfolio</h1>
          <p>Choose a design template to get started.</p>
        </header>

        <Row className="g-4 justify-content-center">
          {TEMPLATES.map((template) => (
            <Col key={template.id} xs={12} md={6}>
              <article className="template-card">
                <div className="template-frame">
                  <div className="template-frame-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  {template.coverImage ? (
                    <img
                      className="template-cover"
                      src={template.coverImage}
                      alt={`${template.name} template preview`}
                    />
                  ) : (
                    <div className="template-cover template-cover-empty">Preview coming soon</div>
                  )}
                </div>
                <div className="template-card-body">
                  <div className="template-title-row">
                    <h2>{template.name}</h2>
                    <span className={`template-tag tag-${template.id}`}>{template.tag}</span>
                  </div>
                  <p>{template.description}</p>
                  <ul>
                    {template.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <Button
                    variant="retro-primary"
                    className="template-choose"
                    disabled={isCreating}
                    onClick={() => chooseTemplate(template.id)}
                  >
                    {creatingId === template.id ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />
                        Creating…
                      </>
                    ) : (
                      'Choose Template'
                    )}
                  </Button>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default TemplateSelectionPage;
