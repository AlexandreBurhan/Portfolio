import SaturdayTimeline from './diagrams/SaturdayTimeline';
import { asset } from './asset';
import SessionCount from './diagrams/SessionCount';
import AgentFlow from './diagrams/AgentFlow';
import SlotFlow from './diagrams/SlotFlow';
import { Inline } from './RichText';
import ZoomImage from './ZoomImage';

export const DIAGRAMS = {
  'saturday-timeline': SaturdayTimeline,
  'session-count': SessionCount,
  'agent-flow': AgentFlow,
  'slot-flow': SlotFlow,
};

export default function Figure({ figure, className = '' }) {
  if (!figure) return null;
  const Diagram = figure.diagram ? DIAGRAMS[figure.diagram] : null;
  if (!Diagram && !figure.src && !figure.video) return null;

  return (
    <figure className={`figure ${figure.narrow ? 'narrow' : ''} ${className}`}>
      <div className="frame">
        {Diagram ? (
          <Diagram />
        ) : figure.video ? (
          // Plays on request only: no autoplay, nothing moves before the visitor asks.
          <video
            controls
            playsInline
            preload="metadata"
            poster={asset(figure.poster)}
            width={figure.width}
            height={figure.height}
            aria-label={figure.alt}
          >
            <source src={asset(figure.video)} type={figure.video.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
          </video>
        ) : (
          // Static export: plain img. Click to see it full screen.
          <ZoomImage src={asset(figure.src)} alt={figure.alt} width={figure.width} height={figure.height} />
        )}
      </div>
      {figure.caption && (
        <figcaption>
          <Inline text={figure.caption} />
        </figcaption>
      )}
    </figure>
  );
}
