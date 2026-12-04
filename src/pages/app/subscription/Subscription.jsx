import { useEffect, useState } from "react";
import SubscriptionFilter from "../../../components/app/subscription/SubscriptionFilter";
import SubscriptionList from "../../../components/app/subscription/SubscriptionList";
import axios from "../../../axios";
import Skeleton from "../../../components/app/dashboard/Skeleton";
import { processError } from "../../../lib/utils";
export default function Subscription() {
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination,setPagination]=useState({})
    const [page,setPage]=useState(1)
    const [search,setSearch]=useState("")
    const [status,setStatus]=useState("All")

    // A new search or filter starts again from page 1.
    const handleSearch=(value)=>{ setSearch(value); setPage(1) }
    const handleStatus=(value)=>{ setStatus(value); setPage(1) }
      useEffect(() => {
        let ignore=false
        const getSubscription = async()=>{
            try {
              setLoading(true)
              const response=await axios.get("/admin/getSubscriptions",{ params:{
                page,
                limit:10,
                search:search||undefined,
                status:status==="All"?undefined:status.toLowerCase(),
              } })
              if(ignore) return
              setSubscriptions(response?.data?.data || [])
              setPagination(response?.data?.pagination || {})
            } catch (error) {
              if(!ignore) processError(error)
            } finally {
              if(!ignore) setLoading(false)
            }
        }
        getSubscription()
        return ()=>{ ignore=true }
      }, [page,search,status])
    return (
        <div className="bg-white rounded-[10px] p-6 space-y-6">
            <SubscriptionFilter setSearch={handleSearch} status={status} setStatus={handleStatus} />
            {loading ? <Skeleton /> : <SubscriptionList pageNo={page} subscriptions={subscriptions} pagination={pagination} setPage={setPage} filtered={Boolean(search||status!=="All")}/>}
            
        </div>
    );
}