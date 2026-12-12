export function ProfileSkeleton() {
  return (
    <div className="profile-skeleton" aria-hidden="true">
      <div className="profile-hero skeleton">
        <div className="brand-mark skeleton" />
        <div className="profile-heading skeleton-copy">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="profile-links">
        <div className="profile-link booking skeleton">
          <div className="skeleton-copy"><span /><span /></div>
          <span className="skeleton-button" />
        </div>
        {["instagram", "location"].map((id) => (
          <div className="profile-link tile skeleton" key={id}>
            <span className="link-icon" />
            <div className="skeleton-copy"><span /><span /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
