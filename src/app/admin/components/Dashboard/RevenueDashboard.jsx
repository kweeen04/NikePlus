import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function RevenueChart() {
  const [weeks, setWeeks] = useState(1);
  const [revenueData, setRevenueData] = useState([]);

  useEffect(() => {
    const fetchRevenue = async () => {
      const res = await fetch(`/api/order/revenue?weeks=${weeks}`);
      const data = await res.json();
      setRevenueData(data);
    };
    fetchRevenue();
  }, [weeks]);

  const data = {
    labels: revenueData.map((r) => r.date),
    datasets: [
      {
        label: "Revenue",
        data: revenueData.map((r) => r.revenue),
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: `Revenue (Last ${weeks} Week${weeks > 1 ? "s" : ""})`,
      },
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="mt-10">
      <div className="flex items-center mb-4 gap-2">
        <label htmlFor="weeks" className="font-medium text-gray-700 dark:text-gray-300">Select Week Range:</label>
        <select
          id="weeks"
          value={weeks}
          onChange={(e) => setWeeks(parseInt(e.target.value))}
          className="p-1 rounded border dark:bg-gray-800 dark:text-white"
        >
          {[1, 2, 3, 4].map((w) => (
            <option key={w} value={w}>{w} Week{w > 1 ? "s" : ""}</option>
          ))}
        </select>
      </div>

      <Line data={data} options={options} />
    </div>
  );
}
