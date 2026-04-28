import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { name: "Jan", patients: 30 },
  { name: "Feb", patients: 50 },
  { name: "Mar", patients: 40 },
];

const Analytics = () => {
  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Analytics</h1>

      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="patients" stroke="#8884d8" />
      </LineChart>
    </div>
  );
};

export default Analytics;