/** Marca del portal: cuatro aplicaciones unidas por un punto central. El cuadrado de fondo solo se ve en modo claro. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
      <rect className="logo-bg" width="64" height="64" rx="16" />
      <path fill="#8fb4f0" d="M20,12 H28 A2,2 0 0 1 30,14 V28 A2,2 0 0 1 28,30 H14 A2,2 0 0 1 12,28 V20 A8,8 0 0 1 20,12 Z" />
      <path fill="#8fd6b4" d="M36,12 H44 A8,8 0 0 1 52,20 V28 A2,2 0 0 1 50,30 H36 A2,2 0 0 1 34,28 V14 A2,2 0 0 1 36,12 Z" />
      <path fill="#f6b992" d="M14,34 H28 A2,2 0 0 1 30,36 V50 A2,2 0 0 1 28,52 H20 A8,8 0 0 1 12,44 V36 A2,2 0 0 1 14,34 Z" />
      <path fill="#c5b8f0" d="M36,34 H50 A2,2 0 0 1 52,36 V44 A8,8 0 0 1 44,52 H36 A2,2 0 0 1 34,50 V36 A2,2 0 0 1 36,34 Z" />
      <circle cx="32" cy="32" r="4.5" fill="#fff" />
    </svg>
  )
}
