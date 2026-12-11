export default function Emblem() {
  return (
    <svg className="emblem" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="30" />
      <circle cx="50" cy="50" r="22" strokeDasharray="2 5" />
      <path d="M50 4 L56 44 L96 50 L56 56 L50 96 L44 56 L4 50 L44 44 Z" />
      <path d="M26 26 L50 43 L74 26 L57 50 L74 74 L50 57 L26 74 L43 50 Z" />
    </svg>
  )
}
