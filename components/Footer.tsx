export default function Footer({ note }: { note?: string }) {
  return (
    <footer>
      <span>SPRINZ Run Club High Performance</span>
      <span className="stripe">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <span id="footNote">{note}</span>
    </footer>
  );
}
