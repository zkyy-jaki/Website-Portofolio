import { useState } from 'react';
import type { ProjectItem } from '../types/portfolio';
import { PROJECT_PREVIEWS } from './previews';

interface ProjectTelemetryPreviewProps {
  project: ProjectItem;
}

export function ProjectTelemetryPreview({
  project,
}: ProjectTelemetryPreviewProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const PreviewComponent = PROJECT_PREVIEWS[project.id];

  return (
    <div className="relative aspect-[16/10] w-full rounded-xl bg-deep border border-line hover:border-line-strong overflow-hidden transition-colors duration-150 ease-smooth">
      {!imageError && (
        <img
          src={project.image}
          alt={project.title}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`absolute inset-0 w-full h-full object-cover object-top ${
            imageLoaded ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none'
          }`}
        />
      )}

      <div className="relative z-0 w-full h-full">
        <PreviewComponent />
      </div>
    </div>
  );
}
