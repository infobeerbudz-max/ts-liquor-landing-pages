export function MobileBar({
  callHref,
  directionsHref,
  shopHref,
}: {
  callHref: string;
  directionsHref?: string;
  shopHref: string;
}) {
  return (
    <div className="mobile-bar" role="navigation" aria-label="Quick actions">
      <a className="btn btn-call" href={callHref}>
        Call
      </a>
      {directionsHref ? (
        <a className="btn btn-secondary" href={directionsHref} target="_blank" rel="noopener noreferrer">
          Directions
        </a>
      ) : (
        <a className="btn btn-secondary" href="/#locations">
          Locations
        </a>
      )}
      <a className="btn btn-primary" href={shopHref} target="_blank" rel="noopener noreferrer">
        Shop Online
      </a>
    </div>
  );
}
