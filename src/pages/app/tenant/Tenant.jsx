import Filter from "../../../components/app/tenant/Filter";
import TenantLists from "../../../components/app/tenant/TenantList";
import { useEffect, useState } from "react";
import axios from "../../../axios";
import Skeleton from "../../../components/app/dashboard/Skeleton";
import { processError } from "../../../lib/utils";


export default function Tenant() {
    const [loading,setloading]=useState(false)
    const [tenant,setTenant]=useState([])
    const [pagination,setPagination]=useState({})
    const [filter,setFilter]=useState("Newest")
    const [search,setSearch]=useState("")
    const [page,setPage]=useState(1)

    // Any search/filter change starts again from page 1.
    const handleSearch=(value)=>{ setSearch(value); setPage(1) }
    const handleFilter=(value)=>{ setFilter(value); setPage(1) }

    useEffect(() => {
        let ignore=false
        const getTenant = async()=>{
            try {
              setloading(true)
              const response=await axios.get("/admin/tenant",{
                params:{page,limit:10,sortBy:filter,search:search||undefined},
              })
              if(ignore) return
              setTenant(response?.data?.data || [])
              setPagination(response?.data?.pagination || {})
            } catch (error) {
              if(!ignore) processError(error)
            } finally {
              if(!ignore) setloading(false)
            }
        }
        getTenant()
        return ()=>{ ignore=true }
      }, [filter,page,search])
    return (
        <div className="bg-white rounded-[10px] p-6 space-y-6">
            <Filter name="Tenant" setSearch={handleSearch} filter={filter} setFilter={handleFilter}/>
            {loading ? <Skeleton /> : <TenantLists data={tenant} pagination={pagination} setPage={setPage} filtered={Boolean(search)}/>}
        </div>
    );
}