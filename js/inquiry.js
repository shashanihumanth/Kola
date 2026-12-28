export function buildMailto(subject, lines) {
  return `mailto:hello@press.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
