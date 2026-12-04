import type { calculateClinicSimulation } from "@/utils/clinic-simulation";

type Result = ReturnType<typeof calculateClinicSimulation>;

export function SimulationComparison({ result, money }: { result: Result; money: Intl.NumberFormat }) {
  const minimum = Math.min(0, result.balance);
  const maximum = Math.max(result.revenue, result.investment);
  const percent = (value: number) => (value / (maximum - minimum)) * 100;
  const zero = percent(-minimum);
  const series = [
    { name: "Faturamento potencial", value: result.revenue, type: "revenue" },
    { name: "Investimento mensal estimado", value: result.investment, type: "investment" },
    { name: "Saldo após o investimento comercial", value: result.balance, type: result.balance < 0 ? "negative" : "balance" },
  ];

  return (
    <figure className="simulation-chart">
      <figcaption>Comparativo mensal</figcaption>
      <dl>
        {series.map(({ name, value, type }) => (
          <div className={`simulation-chart__row simulation-chart__row--${type}`} key={name}>
            <dt>{name}</dt>
            <dd className="simulation-chart__value">{money.format(value)}</dd>
            <dd className="simulation-chart__track" aria-hidden="true">
              <svg viewBox="0 0 100 1" preserveAspectRatio="none" focusable="false">
                <rect className="simulation-chart__bar" x={zero + percent(Math.min(0, value))} width={percent(Math.abs(value))} height="1" />
                <path className="simulation-chart__zero" d={`M${zero} -1V2`} vectorEffect="non-scaling-stroke" />
              </svg>
            </dd>
          </div>
        ))}
      </dl>
      <p className="simulation-chart__scale" aria-hidden="true">
        <span>{money.format(minimum || 0)}</span><span>{money.format(maximum)}</span>
      </p>
    </figure>
  );
}
