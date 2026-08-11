import BarChart from "./BarChart";

/** Kraken funded accounts at period end. Source: Kraken quarterly reporting. */
export default function FundedAccountsChart() {
  return (
    <BarChart
      data={[
        { label: "Q2 2025", value: 4.4 },
        { label: "Q3 2025", value: 5.2 },
        { label: "Q4 2025", value: 5.7 },
      ]}
      yMax={6}
      yTicks={[0, 2, 4, 6]}
      tickFormat={(n) => `${n}m`}
      valueFormat={(n) => `${n}m`}
      tooltipFormat={(n) => `${n}m funded accounts`}
      ariaLabel="Kraken funded accounts rising from 4.4 million in Q2 2025 to 5.7 million by Q4 2025"
    />
  );
}
