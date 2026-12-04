// Ilustração decorativa: o título e a descrição do hero já transmitem a informação.
export function DentalChairIllustration() {
  return (
    <svg className="dental-illustration" viewBox="20 18 286 174" fill="none" aria-hidden="true" focusable="false">
      {/* Piso */}
      <path className="dental-illustration__floor" d="M36 186h256" />

      {/* Coluna, braço do refletor e bandeja de instrumentos */}
      <path className="dental-illustration__line" d="M282 186V38a8 8 0 0 0-8-8H134l-22 17" />
      <path className="dental-illustration__line" d="M270 186h24M282 112h-16" />
      <path className="dental-illustration__fill dental-illustration__line" d="M232 106h34v7a3 3 0 0 1-3 3h-28a3 3 0 0 1-3-3Z" />
      <path className="dental-illustration__line" d="M238 101h12m-8 0v-3m14 3h6" />

      {/* Refletor e feixe de luz em direção ao paciente */}
      <path className="dental-illustration__fill dental-illustration__line" d="M96 43.5 114 38l7 13.5-21.5 9.5a5 5 0 0 1-6.6-2.8l-1.4-4a5 5 0 0 1 4.5-10.7Z" />
      <path className="dental-illustration__beam" d="m98 64-26 19m34-14-20 22" />

      {/* Cadeira: base, encosto, assento, apoio das pernas e de cabeça */}
      <path className="dental-illustration__line" d="M114 186h72" />
      <path className="dental-illustration__fill dental-illustration__line" d="M142 152h16v34h-16z" />
      <path className="dental-illustration__fill dental-illustration__line" d="M58 107.5a6 6 0 0 1 8.1-2.5l55.6 29.5H190a6 6 0 0 1 0 12h-71.5a6 6 0 0 1-2.8-.7l-55.2-29.3a6 6 0 0 1-2.5-9Z" />
      <path className="dental-illustration__fill dental-illustration__line" d="m196 136 61.6 15.6a6 6 0 0 1-3 11.6L193 147.6Z" />
      <path className="dental-illustration__fill dental-illustration__line" d="M41.5 96.5a7 7 0 0 1 9.3-3.4l7.6 3.6a7 7 0 0 1-6 12.7l-7.6-3.6a7 7 0 0 1-3.3-9.3Z" />

      {/* Paciente reclinado, apoiado sobre a cadeira */}
      <path className="dental-illustration__patient dental-illustration__line" d="M66 95.5c6-3.5 13-3 19.5.5l42.5 22.5c4 2.2 6 5.5 6 9.5v6.5h-12.6l-58.3-31c-2.6-2.6-1.8-6.3 2.9-8Z" />
      <path className="dental-illustration__patient dental-illustration__line" d="M130 120h56c4 0 7.5 1.6 10 4.5l55 13.6c3.6.9 5.6 4.3 4.6 7.8l-.9 3.1-59.5-15.2-5.2-.2H134" />
      <circle className="dental-illustration__patient dental-illustration__line" cx="59" cy="86" r="10" />
      <path className="dental-illustration__accent" d="M71 94.5 89 104l-11 9Z" />
    </svg>
  );
}
