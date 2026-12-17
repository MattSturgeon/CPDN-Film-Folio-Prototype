const copyright = {
  name: "Matt Sturgeon",
  year: 2026,
};

export function SiteFooter() {
  return (
    <footer>
      <p className="copyright">
        © {copyright.name} {copyright.year}
      </p>
    </footer>
  );
}

export default SiteFooter;
