import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface ChartData {
  activity: string;
  duration: number;
}

interface ChartsProps {
  data: ChartData[];
}

function Charts({
  data,
}: ChartsProps) {
  return (
    <ResponsiveContainer
      width="100%"
      height={350}
    >
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="activity" />

        <YAxis
          label={{
            value: "Minutes",
            angle: -90,
            position: "insideLeft",
          }}
        />

        <Tooltip
          formatter={(value) => [
            `${value} min`,
            "Duration",
          ]}
        />

        <Bar
          dataKey="duration"
          fill="#1976d2"
          name="Total Minutes"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default Charts;