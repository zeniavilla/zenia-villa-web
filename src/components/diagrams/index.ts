import type { ComponentType } from 'react';
import type { ProjectDiagram } from '@/data/projects.ts';
import IngestPipelineDiagram, { IngestPipelineThumbnail } from './ingest-pipeline-diagram.tsx';
import LiveStreamProfilesDiagram, { LiveStreamProfilesThumbnail } from './live-stream-profiles-diagram.tsx';

/** Code-built diagrams keyed by `ProjectDataItem.diagram`. */
export const DIAGRAMS: Record<
  ProjectDiagram,
  { title: string; component: ComponentType; thumbnail: ComponentType }
> = {
  'ingest-pipeline': {
    title: 'Before & After',
    component: IngestPipelineDiagram,
    thumbnail: IngestPipelineThumbnail,
  },
  'live-stream-profiles': {
    title: 'The 3-Layer Merge',
    component: LiveStreamProfilesDiagram,
    thumbnail: LiveStreamProfilesThumbnail,
  },
};
