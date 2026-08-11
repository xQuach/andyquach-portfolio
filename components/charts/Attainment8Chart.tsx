import BarChart from "./BarChart";

/** Attainment 8, Bishop Vesey's Grammar School. Source: DfE compare school performance. */
export default function Attainment8Chart() {
  return (
    <BarChart
      data={[
        { label: "2023", value: 75.2 },
        { label: "2024", value: 75.8 },
        { label: "2025", value: 77.1 },
      ]}
      yMax={80}
      yTicks={[0, 20, 40, 60, 80]}
      tickFormat={(n) => `${n}`}
      valueFormat={(n) => `${n}`}
      tooltipFormat={(n) => `Attainment 8 score ${n}`}
      reference={{ value: 46.1, label: "England average 46.1" }}
      ariaLabel="Attainment 8 score at Bishop Vesey's rising from 75.2 in 2023 to 77.1 in 2025, against an England average of about 46"
      barMaxWidth={88}
    />
  );
}
