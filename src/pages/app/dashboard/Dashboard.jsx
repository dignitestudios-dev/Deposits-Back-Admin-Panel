import DashboardBar from "../../../components/app/dashboard/DashboardBar";
import DashboardStats from "../../../components/app/dashboard/DashboardStats";
import DashboardBarChart from "../../../components/app/dashboard/DashboardBarChart";
import TotalStats from "../../../components/app/dashboard/TotalStats";

import FilterToolBar from "../../../components/app/dashboard/FilterToolBar";
import ToggleButton from "../../../components/app/dashboard/ToggleButton";
import { useEffect, useState } from "react";
import LandLoad from "../../../components/app/dashboard/LandLoad";
import Tenant from "../../../components/app/dashboard/Tenant";
import axios from "../../../axios";
import Skeleton from "../../../components/app/dashboard/Skeleton";
import { SuccessToast } from "../../../components/global/Toaster";
import { processError } from "../../../lib/utils";
import { dateFormate } from "../../../lib/helpers";
import { downloadBlob, getFilenameFromDisposition, processBlobError } from "../../../lib/download";

const NO_DATE_RANGE = { startDate: "", endDate: "" };

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("landlord");
    const [loading,setloading]=useState(true)
    const [loadedStatsKey,setLoadedStatsKey]=useState(null)
    const [stats, setStats] = useState({});
    const [pagination, setPagination] = useState({});
    const [filter, setFilter] = useState("7d");
    const [search, setSearch] = useState("");
    const [dateRange, setDateRange] = useState(NO_DATE_RANGE);
    const [page, setPage] = useState(1);
    const [userdata, setUserdata] = useState([]);
    const [downloading, setDownloading] = useState(false);

    // Any change to what the table shows starts again from page 1.
    const handleFilter = (value) => { setFilter(value); setPage(1); };
    const handleTab = (value) => { setActiveTab(value); setPage(1); };
    const handleSearch = (value) => { setSearch(value); setPage(1); };
    const handleDateRange = (value) => { setDateRange(value); setPage(1); };

    const buildParams = (userType, extra = {}) => ({
        filter: filter.toLowerCase(), // the backend only accepts "all", not "All"
        userType,
        search: search || undefined,
        startDate: dateRange.startDate || undefined,
        endDate: dateRange.endDate ? `${dateRange.endDate}T23:59:59.999` : undefined,
        ...extra,
    });

    useEffect(() => {
        let ignore = false;
        const getUsers = async () => {
            try {
                setloading(true)
                const response = await axios.get("/admin/dashboard", {
                    params: buildParams(activeTab, { page, limit: 5 }),
                })
                if (ignore) return;
                const data = response?.data?.data
                setUserdata(data?.revenue?.data || [])
                setStats(data || {})
                setLoadedStatsKey(statsKey)
                setPagination(data?.revenue?.pagination || {})
            } catch (error) {
                if (!ignore) processError(error)
            } finally {
                if (!ignore) setloading(false)
            }
        }
        getUsers()
        return () => { ignore = true };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filter, page, activeTab, search, dateRange])

    // The backend builds the report file, using the same filters as the dashboard.
    const handleDownload = async () => {
        try {
            setDownloading(true);
            const response = await axios.get("/admin/dashboard/report", {
                params: buildParams(undefined, { format: "csv" }),
                responseType: "blob",
            });
            const fallbackName = `dashboard-report-${dateFormate(new Date())}.csv`;
            const filename = getFilenameFromDisposition(response.headers?.["content-disposition"]) || fallbackName;
            downloadBlob(response.data, filename);
            SuccessToast("Report downloaded successfully");
        } catch (error) {
            await processBlobError(error);
        } finally {
            setDownloading(false);
        }
    };

    // The cards show a placeholder while numbers for a new period load. Paging or
    // switching the Landlords / Tenants tab does not change them, so they stay.
    const statsKey = `${filter}|${search}|${dateRange.startDate}|${dateRange.endDate}`;
    const statsLoading = loading && loadedStatsKey !== statsKey;

    const isFiltered = Boolean(search || dateRange.startDate || dateRange.endDate);

    return (
        <div className="space-y-5">
         <DashboardBar filter={filter} setFilter={handleFilter} onDownload={handleDownload} downloading={downloading}/>
         <DashboardStats stats={stats} filter={filter} loading={statsLoading}/>
         <div className="flex flex-col gap-4 lg:flex-row">
         <DashboardBarChart  />
         <TotalStats stats={stats} loading={statsLoading}/>
         </div>
         <div className="card p-5">
            <FilterToolBar onSearch={handleSearch} dateRange={dateRange} onDateRangeChange={handleDateRange}/>
            <ToggleButton activeTab={activeTab} setActiveTab={handleTab} />
      
         {loading ? <Skeleton /> : activeTab === "landlord" ? <LandLoad data={userdata} pagination={pagination} setPage={setPage} filtered={isFiltered} /> : <Tenant data={userdata} pagination={pagination} setPage={setPage} filtered={isFiltered} />}
         </div>
        </div>
    );
}
