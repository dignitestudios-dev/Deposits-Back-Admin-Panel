
import { useEffect, useState } from "react";
import Filter from "../../../components/app/properties/Filter";
import PropertiesList from "../../../components/app/properties/PropertiesList";
import axios from "../../../axios";
import Skeleton from "../../../components/app/dashboard/Skeleton";
import { processError } from "../../../lib/utils";
export default function Properties() {
    const [type,setType]=useState("Occupied")
    const [rentStatus,setRentStatus]=useState("Unpaid")
    const [loading,setloading]=useState(false)
    const [properties,setProperties]=useState([])
    const [pagination,setPagination]=useState({})
    const [search,setSearch]=useState("")
    const [sortBy,setSortBy]=useState("Newest")
    const [page,setPage]=useState(1)

    // Any search/filter change starts again from page 1.
    const handleSearch=(value)=>{ setSearch(value); setPage(1) }
    const handleType=(value)=>{ setType(value); setPage(1) }
    const handleRentStatus=(value)=>{ setRentStatus(value); setPage(1) }
    const handleSort=(value)=>{ setSortBy(value); setPage(1) }

    useEffect(() => {
        let ignore=false
        const getProperties = async()=>{
            try {
              setloading(true)
              const response=await axios.get("/admin/property",{
                params:{page,limit:10,rentStatus,status:type,sortBy,search:search||undefined},
              })
              if(ignore) return
              setProperties(response?.data?.data || [])
              setPagination(response?.data?.pagination || {})
            } catch (error) {
              if(!ignore) processError(error)
            } finally {
              if(!ignore) setloading(false)
            }
        }
        getProperties()
        return ()=>{ ignore=true }
      }, [page,search,type,rentStatus,sortBy])
    return (
        <div className=" bg-white rounded-[10px] p-6 space-y-6">
            <Filter type={type} setType={handleType} status={rentStatus} setStatus={handleRentStatus} setSearch={handleSearch} sortBy={sortBy} setSortBy={handleSort}/>
            {loading ? <Skeleton /> : <PropertiesList properties={properties} pagination={pagination} setPage={setPage} filtered/>}
        </div>
    );
}