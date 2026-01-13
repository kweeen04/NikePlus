import React from "react";
import { Line, Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { GetAllProduct } from "@/services/productService";
import { RevenueReport } from "@/services/orderService";
import CommonUtil from "@/common/commonUtils";
import RevenueChart from "./RevenueDashboard"
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function ProductDashBoard() {
    const { productData } = GetAllProduct();
    const { reportData, isLoading } = RevenueReport();
    const productCounts = CommonUtil.getCountByData(productData, "category");

    const options = {
        responsive: true,
        plugins: {
            legend: { position: "bottom" },
            title: { display: true, text: "Total of Products" },
        },
    };

    const productOverviewData = {
        labels: ["Shoes", "Clothings", "Accessories and Equipment"],
        datasets: [{
            label: "Item",
            data: productCounts,
            backgroundColor: [
                "rgba(255, 99, 132, 0.2)",
                "rgba(255, 159, 64, 0.2)",
                "rgba(75, 192, 192, 0.2)",
            ],
            borderColor: "rgb(75, 192, 192)",
            tension: 0.1,
        }],
    };

    // Prepare revenue chart data (dynamic)
    const revenueLabels = reportData?.map(day => day._id) || [];
    const revenuePoints = reportData?.map(day => day.totalRevenue) || [];

    const revenueChartData = {
        labels: revenueLabels,
        datasets: [{
            label: "Revenue ($)",
            data: revenuePoints,
            fill: false,
            borderColor: "rgb(75, 192, 192)",
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            tension: 0.1,
        }],
    };

    return (
        <div className="dark:text-textDark">
            <h1 className="my-6 text-2xl font-semibold">Product Dashboard</h1>

            <h2 className="mb-4 text-xl">Product Statics</h2>
            <Bar options={options} data={productOverviewData} />

            <h2 className="mb-4 mt-16 text-xl">Revenue (Weekly range)</h2>
            {/* {isLoading ? <p>Loading chart...</p> : <Line options={options} data={revenueChartData} />} */}
            <RevenueChart />
        </div>
    );
}
