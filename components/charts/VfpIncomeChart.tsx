import BarChart from "./BarChart";

/** Vietnamese Family Partnership total income. Source: Charity Commission accounts, no. 1183593. */
export default function VfpIncomeChart() {
  return (
    <BarChart
      data={[
        { label: "FY21", value: 36371 },
        { label: "FY22", value: 51965 },
        { label: "FY23", value: 54936 },
        { label: "FY24", value: 84408 },
        { label: "FY25", value: 84208 },
      ]}
      yMax={90000}
      yTicks={[0, 30000, 60000, 90000]}
      tickFormat={(n) => `£${n / 1000}k`}
      valueFormat={(n) => `£${Math.round(n / 1000)}k`}
      tooltipFormat={(n) => `£${n.toLocaleString("en-GB")} income`}
      ariaLabel="Vietnamese Family Partnership total income rising from £36,371 in FY21 to £84,208 in FY25"
      barMaxWidth={72}
    />
  );
}
