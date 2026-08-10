import BarChart from "./BarChart";

/** YouLend Limited consolidated revenue. Source: audited group accounts, Companies House 12576377. */
export default function YouLendRevenueChart() {
  return (
    <BarChart
      data={[
        { label: "FY23", value: 67.6 },
        { label: "FY24", value: 119.0 },
        { label: "FY25", value: 171.5 },
      ]}
      yMax={180}
      yTicks={[0, 60, 120, 180]}
      tickFormat={(n) => `£${n}m`}
      valueFormat={(n) => `£${n}m`}
      tooltipFormat={(n) => `£${n}m revenue`}
      ariaLabel="YouLend group revenue rising from £67.6m in FY23 to £119.0m in FY24 and £171.5m in FY25"
    />
  );
}
