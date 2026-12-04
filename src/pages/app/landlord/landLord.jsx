import LandLordList from "../../../components/app/landload/LandLordList";
import Filter from "../../../components/app/tenant/Filter";
import { useEffect, useState } from "react";
import axios from "../../../axios";
import Skeleton from "../../../components/app/dashboard/Skeleton";
import { processError } from "../../../lib/utils";
export default function Landlord() {
    const [filter,setFilter]=useState("Newest")
    const [loading,setloading]=useState(false)
    const [landlord,setLandlord]=useState([])
    const [pagination,setPagination]=useState({})
    const [search,setSearch]=useState("")
    const [page,setPage]=useState(1)

    // Any search/filter change starts again from page 1.
    const handleSearch=(value)=>{ setSearch(value); setPage(1) }
    const handleFilter=(value)=>{ setFilter(value); setPage(1) }

    useEffect(() => {
        let ignore=false
        const getLandlord = async()=>{
            try {
              setloading(true)
              const response=await axios.get("/admin/landlord",{
                params:{page,limit:10,sortBy:filter,search:search||undefined},
              })
              if(ignore) return
              setLandlord(response?.data?.data || [])
              setPagination(response?.data?.pagination || {})
            } catch (error) {
              if(!ignore) processError(error)
            } finally {
              if(!ignore) setloading(false)
            }
        }
        getLandlord()
        return ()=>{ ignore=true }
      }, [filter,page,search])
    return (
        <div className="bg-white rounded-[10px] p-6 space-y-6">
            <Filter name="Landlord" setFilter={handleFilter} filter={filter} setSearch={handleSearch}/>
            {loading ? <Skeleton /> : <LandLordList data={landlord} pagination={pagination} setPage={setPage} filtered={Boolean(search)}/>}
        </div>
    );
}