export interface SiteHeaderProps {
  title: string;
}

export function SiteHeader({ title }: SiteHeaderProps) {
  return (
    <header className="site-header" aria-labelledby="site-heading">
      <h1 id="site-heading">{title}</h1>
    </header>
  );
}

export default SiteHeader;
