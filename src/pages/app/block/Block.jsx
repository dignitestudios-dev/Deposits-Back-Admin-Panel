import BlockFilter from "../../../components/app/block/BlockFilter";
import BlockList from "../../../components/app/block/BlockList";
import { useCallback, useEffect, useRef, useState } from "react";
import axios from "../../../axios";
import { SuccessToast } from "../../../components/global/Toaster";
import { processError } from "../../../lib/utils";
import { formatStatus, NO_DATE_RANGE } from "../../../lib/helpers";

export default function Block() {
    const [block , setBlock] = useState([]);
    const [pagination, setPagination] = useState({});
    const [type, setType] = useState("landlord");
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [dateRange, setDateRange] = useState(NO_DATE_RANGE);
    const [unblocking,setUnblocking]=useState(false)
    const [loading, setLoading] = useState(true);
    const latestRequest = useRef(0);
    const [deleteModalIsOpen, setDeleteModalIsOpen] = useState(false);

    // Switching tab starts again from page 1.
    const handleType=(value)=>{ setType(value); setPage(1) }
    // A new search or date range also starts again from page 1.
    const handleSearch=(value)=>{ setSearch(value); setPage(1) }
    const handleDateRange=(value)=>{ setDateRange(value); setPage(1) }

    const getUsers=useCallback(async()=>{
        // Only the newest request may update the screen (tabs can be switched quickly).
        const requestId = ++latestRequest.current;
        setLoading(true)
        try {
          const response=await axios.get("/admin/block",{ params:{
            page,
            limit:10,
            type,
            search:search||undefined,
            startDate:dateRange.startDate||undefined,
            endDate:dateRange.endDate?`${dateRange.endDate}T23:59:59.999`:undefined,
          } })
          if (requestId !== latestRequest.current) return
          setBlock(response?.data?.data || [])
          setPagination(response?.data?.pagination || {})
        } catch (error) {
          if (requestId !== latestRequest.current) return
          setBlock([])
          processError(error)
        } finally {
          if (requestId === latestRequest.current) setLoading(false)
        }
    },[page,type,search,dateRange])

    const unblock=async(id , blockType)=>{
        try {
          setUnblocking(true)
          const response=await axios.post(`/admin/block/${id}`,{
            isBlocked:false,
            type:blockType
          })
          if (response?.data?.success) {
            SuccessToast(`${formatStatus(blockType)} unblocked successfully`)
            setDeleteModalIsOpen(false)
            getUsers()
          }
        } catch (error) {
          processError(error)
        } finally {
          setUnblocking(false)
        }
    }

    useEffect(() => {
        getUsers()
    }, [getUsers])

    return (
        <div className="card space-y-5 p-5">
            <BlockFilter setSearch={handleSearch} dateRange={dateRange} setDateRange={handleDateRange} />
            <BlockList blockUser={block} pagination={pagination} setPage={setPage} type={type} setType={handleType} deleteModalIsOpen={deleteModalIsOpen} setDeleteModalIsOpen={setDeleteModalIsOpen} unblock={unblock} unblocking={unblocking} loading={loading} filtered={Boolean(search||dateRange.startDate||dateRange.endDate)}/>
          
        </div>
    );
}
