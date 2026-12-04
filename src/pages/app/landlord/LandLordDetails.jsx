import { useEffect, useState } from "react";
import BackBar from "../../../components/app/landload/BackBar";
import Filter from "../../../components/app/landload/Filter";
import HeaderDetail from "../../../components/app/landload/HeaderDetail";
import LandLordContact from "../../../components/app/landload/LandLordContact";
import PropertieList from "../../../components/app/landload/PropertieList";
import { useParams } from "react-router";
import axios from "../../../axios";
import Skeleton from "../../../components/app/dashboard/Skeleton";
import EmptyState from "../../../components/global/EmptyState";
import Pagination from "../../../components/global/Pagination";
import { SuccessToast } from "../../../components/global/Toaster";
import { processError } from "../../../lib/utils";

export default function LandLordDetails() {
  const {id} = useParams()
  const [propertiesLoading,setPropertiesLoading]=useState(false)
  const [actionLoading,setActionLoading]=useState(false)
  const [landlordDetails,setLandlordDetails]=useState({})
  const [type,setType]=useState("All")
  const [search,setSearch]=useState("")
  const [rentStatus,setRentStatus]=useState("All")
  const [page,setPage]=useState(1)
  const [pagination,setPagination]=useState({})
  const [landlordproperties,setLandlordproperties]=useState([])
  const [isOpen, setIsOpen] = useState(false);
  const [unblockOpen, setUnblockOpen] = useState(false);
  const [refresh, setRefresh] = useState(0);

  // Any search/filter change starts again from page 1.
  const handleType=(value)=>{ setType(value); setPage(1) }
  const handleRentStatus=(value)=>{ setRentStatus(value); setPage(1) }
  const handleSearch=(value)=>{ setSearch(value); setPage(1) }

  useEffect(() => {
    let ignore=false
    const getLandlordDetails=async()=>{
      try {
        const response=await axios.get(`/admin/landlord/${id}`)
        if(!ignore) setLandlordDetails(response?.data?.data || {})
      } catch (error) {
        if(!ignore) processError(error)
      }
    }
    getLandlordDetails()
    return ()=>{ ignore=true }
  }, [id,refresh])

  useEffect(() => {
    let ignore=false
    const getLandlordProperties=async()=>{
      try {
        setPropertiesLoading(true)
        const response=await axios.get(`/admin/landlord/${id}/properties`,{
          params:{
            rentStatus:rentStatus==="All"?undefined:rentStatus,
            type:type==="All"?undefined:type,
            search:search||undefined,
            page,
            limit:10,
          },
        })
        if(ignore) return
        setLandlordproperties(response?.data?.data?.properties || [])
        setPagination(response?.data?.pagination || {})
      } catch (error) {
        if(!ignore) processError(error)
      } finally {
        if(!ignore) setPropertiesLoading(false)
      }
    }
    getLandlordProperties()
    return ()=>{ ignore=true }
  }, [id,type,rentStatus,search,page])

  const changeBlockStatus=async(payload,successMessage,onDone)=>{
    try {
      setActionLoading(true)
      const response=await axios.post(`/admin/block/${id}`,{...payload,type:"landlord"})
      if (response?.data?.success) {
        SuccessToast(successMessage)
        onDone()
        setRefresh((value)=>value+1)
      }
    } catch (error) {
      processError(error)
    } finally {
      setActionLoading(false)
    }
  }

  const blockLandlord=(reason,setDesc)=>
    changeBlockStatus({isBlocked:true,reason},"Landlord blocked successfully",()=>{
      setIsOpen(false)
      setDesc("")
    })

  const unblockLandlord=()=>
    changeBlockStatus({isBlocked:false},"Landlord unblocked successfully",()=>setUnblockOpen(false))

  const isFiltered = Boolean(search) || type !== "All" || rentStatus !== "All"

  return (
    <div className="space-y-4">
      <BackBar label="Landlords" title="Landlord Details" fallback="/landlords"/>
      <HeaderDetail
        landlord={landlordDetails}
        blockLandlord={blockLandlord}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        unblockOpen={unblockOpen}
        setUnblockOpen={setUnblockOpen}
        unblockLandlord={unblockLandlord}
        actionLoading={actionLoading}
      />
      <div className="w-full flex gap-4">
        <div className="w-full h-full space-y-4 bg-white rounded-[10px] p-4">
          <Filter setType={handleType} type={type} setRentStatus={handleRentStatus} setSearch={handleSearch} rentStatus={rentStatus}/>
          {propertiesLoading ? <Skeleton /> : landlordproperties.length === 0 ? <EmptyState filtered={isFiltered} message={isFiltered ? undefined : "No properties found."} /> : <PropertieList properties={landlordproperties}/>
          }
          <div className="flex justify-end">
            <Pagination pagnition={pagination} setPageNo={setPage}/>
          </div>
        </div>
        <div className="w-[55%]     h-full bg-white rounded-[10px] p-4">
          <LandLordContact landlord={landlordDetails} />
        </div>
      </div>
    </div>
  );
}
