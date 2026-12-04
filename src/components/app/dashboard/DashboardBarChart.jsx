import React, { useEffect, useMemo, useState } from "react";
import { FaRegCalendarAlt } from "react-icons/fa";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import axios from "../../../axios";
import { getYearRanges } from "../../../lib/helpers";

// Register components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const years = getYearRanges();
const EMPTY_VALUES = MONTHS.map(() => 0);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
      text: "",
    },
    tooltip: {
      enabled: false, // disables tooltip on hover
    },
  },
  hover: {
    mode: null, // disables hover interaction
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        font: {
          size: 14,
        },
      },
      barPercentage: 0,
      categoryPercentage: 0,
    },
    y: {
      beginAtZero: true,
      ticks: {
        font: { size: 14 },
      },
      grid: {
        color: "#EEF2F6",
      },
      border: { display: false },
    },
  },
};

// The chart has its own year filter and loads its own data, so the dashboard
// filter, the Landlord/Tenant tabs and the table never change it.
const BarChart = () => {
  const [selectedYear, setSelectedYear] = useState(years[years.length - 1].value); // current year range
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [values, setValues] = useState(EMPTY_VALUES); // revenue per month, in thousands of dollars
  const [status, setStatus] = useState("loading"); // loading | ready | unavailable

  useEffect(() => {
    let ignore = false;
    const selected = years.find((y) => y.value === selectedYear);

    const getRevenue = async () => {
      try {
        setStatus("loading");
        const response = await axios.get("/admin/dashboard/revenue", {
          params: { year: selected.year },
        });
        const months = response?.data?.data?.months || [];
        const revenue = MONTHS.map(
          (_, index) =>
            Number(months.find((m) => m.month === index + 1)?.revenue || 0) / 1000
        );
        if (!ignore) {
          setValues(revenue);
          setStatus("ready");
        }
      } catch {
        if (!ignore) {
          setValues(EMPTY_VALUES);
          setStatus("unavailable");
        }
      }
    };

    getRevenue();
    return () => {
      ignore = true;
    };
  }, [selectedYear]);

  const data = useMemo(() => {
    const maxValue = Math.max(...values);
    return {
      labels: MONTHS,
      datasets: [
        {
          data: values,
          borderRadius: 6,
          borderSkipped: false,
          // darkest gradient for the highest month, lighter for the others
          backgroundColor: function (context) {
            const chart = context.chart;
            const { ctx, chartArea } = chart;

            if (!chartArea) return;

            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(1, "#003897");
            gradient.addColorStop(0, "#1F66E5");

            return maxValue > 0 && values[context.dataIndex] === maxValue ? gradient : "#C7DAFB";
          },
        },
      ],
    };
  }, [values]);

  return (
    <div className="card w-full min-w-0 p-6 lg:flex-1">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="section-title">Monthly Revenue Generated</h1>
        <div className=" flex  justify-end">
          <div className="relative">
            <button
              type="button"
              className="flex h-10 items-center gap-2 rounded-full border border-ink-200 bg-white px-4 text-sm font-medium text-ink-700 transition hover:bg-ink-50"
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              <FaRegCalendarAlt className="text-brand-600" />
              <span>
                {years.find((y) => y.value === selectedYear)?.label}
              </span>
              <svg className="ml-1 h-4 w-4 text-ink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            {dropdownOpen && (
              <ul className="absolute right-0 z-20 mt-2 w-48 animate-rise-in rounded-xl border border-ink-200 bg-white p-1 shadow-pop">
                {years.map((year) => (
                  <li
                    key={year.value}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-sm hover:bg-ink-100 ${selectedYear === year.value ? "bg-brand-50 font-semibold text-brand-700" : "text-ink-700"}`}
                    onClick={() => {
                      setSelectedYear(year.value);
                      setDropdownOpen(false);
                    }}
                  >
                    {year.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <div className="w-full">  
        <p className="mt-2 text-xs font-semibold text-ink-700">Revenue <span className="font-normal text-ink-400">(In Thousands $)</span></p>
      <div className="relative h-[300px] pt-2">
        <Bar data={data} options={options} />
        {status !== "ready" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="rounded-full bg-white/90 px-4 py-2 text-sm text-ink-500 shadow-card">
              {status === "loading" ? "Loading revenue..." : "Revenue data is not available yet."}
            </p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};


export default React.memo(BarChart);
