import { useState } from 'react';
import type { CSSProperties } from 'react';

import { Button } from '@/shared/ui/Button';

const githubUrl = 'https://github.com/masaud155/react-folder-architecture';

const trustPoints = [
  'Feature-based architecture',
  'Strict TypeScript',
  'Vite powered',
  'Team-friendly structure',
];

const folderTree = [
  { depth: 0, name: 'src/', type: 'root' },
  { depth: 1, name: 'app/', type: 'folder' },
  { depth: 1, name: 'features/', type: 'folder' },
  { depth: 2, name: 'auth/', type: 'feature' },
  { depth: 2, name: 'billing/', type: 'feature' },
  { depth: 2, name: 'dashboard/', type: 'feature' },
  { depth: 1, name: 'entities/', type: 'folder' },
  { depth: 1, name: 'shared/', type: 'folder' },
  { depth: 1, name: 'lib/', type: 'folder' },
  { depth: 1, name: 'config/', type: 'folder' },
  { depth: 1, name: 'assets/', type: 'folder' },
];

const features = [
  {
    icon: 'FB',
    title: 'Feature Based',
    description: 'Keep business logic isolated inside feature modules.',
  },
  {
    icon: 'TS',
    title: 'Strict TypeScript',
    description: 'Use strong typing for safer scaling and cleaner refactors.',
  },
  {
    icon: 'UI',
    title: 'Shared UI Layer',
    description: 'Reusable UI components without mixing product logic.',
  },
  {
    icon: 'CB',
    title: 'Clean Boundaries',
    description:
      'Separate app setup, features, entities, shared code, and infrastructure.',
  },
];

const architectureLayers = [
  {
    path: 'app/',
    title: 'Application shell',
    description: 'Handles providers, routing, layouts, and global styles.',
  },
  {
    path: 'features/',
    title: 'Product behavior',
    description: 'Owns product behavior, feature APIs, and business workflows.',
  },
  {
    path: 'shared/',
    title: 'Reusable foundation',
    description: 'Contains reusable UI, hooks, utilities, and common types.',
  },
];

const folderStructureText = `src/
  app/
  features/
    auth/
    billing/
    dashboard/
  entities/
  shared/
  lib/
  config/
  assets/`;

export function DashboardOverview() {
  const [copyLabel, setCopyLabel] = useState('Copy Folder Structure');

  const copyFolderStructure = async () => {
    await navigator.clipboard.writeText(folderStructureText);
    setCopyLabel('Copied');

    window.setTimeout(() => {
      setCopyLabel('Copy Folder Structure');
    }, 1800);
  };

  return (
    <div className="landing-page">
      <nav className="top-nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="React Folder Architecture home">
          <span className="brand-mark">RF</span>
          <span>React Folder Architecture</span>
        </a>

        <div className="nav-links">
          <a href="#architecture">Architecture</a>
          <a href="#features">Features</a>
          <a href="#folder-structure">Folder Structure</a>
          <a href={githubUrl}>GitHub</a>
        </div>

        <a className="button button--secondary nav-button" href={githubUrl}>
          GitHub
        </a>
      </nav>

      <section id="top" className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-badge">Starter Template</span>
          <h1 id="hero-title">
            Build large React apps with a folder structure that stays clean.
          </h1>
          <p>
            A scalable React + TypeScript architecture built around feature
            isolation, reusable shared code, clean domain boundaries, and
            production-ready project organization.
          </p>

          <div className="hero-actions">
            <a className="button button--primary button--large" href={githubUrl}>
              View on GitHub
            </a>
            <a className="button button--secondary button--large" href="#folder-structure">
              Explore Structure
            </a>
          </div>

          <ul className="trust-list" aria-label="Template highlights">
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div id="folder-structure" className="folder-preview" aria-label="Folder tree">
          <div className="preview-toolbar">
            <span className="window-dot window-dot--red" />
            <span className="window-dot window-dot--yellow" />
            <span className="window-dot window-dot--green" />
            <span className="preview-title">react-scalable-folder-structure</span>
          </div>
          <div className="tree-panel">
            {folderTree.map((item) => (
              <div
                className={`tree-row tree-row--${item.type}`}
                key={`${String(item.depth)}-${item.name}`}
                style={{ '--depth': item.depth } as CSSProperties}
              >
                <span className="tree-icon" aria-hidden="true" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="feature-section" aria-label="Features">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <span className="feature-icon">{feature.icon}</span>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <section
        id="architecture"
        className="architecture-section"
        aria-labelledby="architecture-title"
      >
        <div className="section-heading">
          <span className="section-kicker">Architecture</span>
          <h2 id="architecture-title">Designed for real-world React projects</h2>
        </div>

        <div className="architecture-grid">
          {architectureLayers.map((layer) => (
            <article className="architecture-card" key={layer.path}>
              <span>{layer.path}</span>
              <h3>{layer.title}</h3>
              <p>{layer.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section" aria-labelledby="cta-title">
        <div>
          <span className="section-kicker">Start clean</span>
          <h2 id="cta-title">Start with a structure your team can understand.</h2>
          <p>
            Use this repository as a reference for building React applications that
            are easier to scale, refactor, and maintain.
          </p>
        </div>

        <div className="cta-actions">
          <a className="button button--primary button--large" href={githubUrl}>
            Open GitHub Repo
          </a>
          <Button
            className="button--large"
            variant="secondary"
            onClick={() => {
              void copyFolderStructure();
            }}
          >
            {copyLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}
