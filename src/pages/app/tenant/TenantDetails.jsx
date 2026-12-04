import { useParams } from "react-router";
import BackBar from "../../../components/app/landload/BackBar";
import Filter from "../../../components/app/landload/Filter";
import HeaderDetail from "../../../components/app/tenant/HeaderDetail";
import PropertieList from "../../../components/app/tenant/PropertieList";
import TenantContact from "../../../components/app/tenant/TenantContact";
import { useEffect, useState } from "react";
import axios from "../../../axios";
import Skeleton from "../../../components/app/dashboard/Skeleton";
import EmptyState from "../../../components/global/EmptyState";
import Pagination from "../../../components/global/Pagination";
import { SuccessToast } from "../../../components/global/Toaster";
import { processError } from "../../../lib/utils";

export default function TenantDetails() {
    const {id} = useParams()

    const [propertiesLoading,setPropertiesLoading]=useState(false)
    const [actionLoading,setActionLoading]=useState(false)
    const [tenantDetails,setTenantDetails]=useState({})
    const [tenantproperties,setTenantproperties]=useState([])
    const [pagination,setPagination]=useState({})
    const [type,setType]=useState("All")
    const [search,setSearch]=useState("")
    const [rentStatus,setRentStatus]=useState("All")
    const [page,setPage]=useState(1)
    const [isOpen, setIsOpen] = useState(false);
    const [unblockOpen, setUnblockOpen] = useState(false);
    const [refresh, setRefresh] = useState(0);

    // Any search/filter change starts again from page 1.
    const handleType=(value)=>{ setType(value); setPage(1) }
    const handleRentStatus=(value)=>{ setRentStatus(value); setPage(1) }
    const handleSearch=(value)=>{ setSearch(value); setPage(1) }

    useEffect(() => {
        let ignore=false
        const getTenantDetails=async()=>{
            try {
              const response=await axios.get(`/admin/tenant/${id}`)
              if(!ignore) setTenantDetails(response?.data?.data?.user || {})
            } catch (error) {
              if(!ignore) processError(error)
            }
        }
        getTenantDetails()
        return ()=>{ ignore=true }
    }, [id,refresh])

    useEffect(() => {
        let ignore=false
        const getTenantProperties=async()=>{
            try {
              setPropertiesLoading(true)
              const response=await axios.get(`/admin/tenant/${id}/properties`,{
                params:{
                  rentStatus:rentStatus==="All"?undefined:rentStatus,
                  type:type==="All"?undefined:type,
                  search:search||undefined,
                  page,
                  limit:10,
                },
              })
              if(ignore) return
              setTenantproperties(response?.data?.data?.properties || [])
              setPagination(response?.data?.pagination || {})
            } catch (error) {
              if(!ignore) processError(error)
            } finally {
              if(!ignore) setPropertiesLoading(false)
            }
        }
        getTenantProperties()
        return ()=>{ ignore=true }
    }, [id,rentStatus,type,search,page])

    const changeBlockStatus=async(payload,successMessage,onDone)=>{
        try {
          setActionLoading(true)
          const response=await axios.post(`/admin/block/${id}`,{...payload,type:"tenant"})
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

    const blockTenant=(reason,setDesc)=>
        changeBlockStatus({isBlocked:true,reason},"Tenant blocked successfully",()=>{
          setIsOpen(false)
          setDesc("")
        })

    const unblockTenant=()=>
        changeBlockStatus({isBlocked:false},"Tenant unblocked successfully",()=>setUnblockOpen(false))

    const isFiltered = Boolean(search) || type !== "All" || rentStatus !== "All"

        return (
        <div className="space-y-4">
            <BackBar label="Tenants" title="Tenant Details" fallback="/tenants"/>
            <HeaderDetail
              tenant={tenantDetails}
              blockTenant={blockTenant}
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              unblockOpen={unblockOpen}
              setUnblockOpen={setUnblockOpen}
              unblockTenant={unblockTenant}
              actionLoading={actionLoading}
            />
            <div className="flex w-full flex-col gap-4 xl:flex-row">
        <div className="card min-w-0 flex-1 space-y-5 p-5">
            <Filter setType={handleType} type={type} setRentStatus={handleRentStatus} setSearch={handleSearch} rentStatus={rentStatus}/>
            {propertiesLoading ? <Skeleton columns={6} /> : tenantproperties.length === 0 ? <EmptyState filtered={isFiltered} message={isFiltered ? undefined : "No properties found."} /> : <PropertieList properties={tenantproperties}/>}
            <div className="flex justify-end">
              <Pagination pagnition={pagination} setPageNo={setPage}/>
            </div>
            </div>
            <div className="card h-fit w-full p-5 xl:w-[42%]">
            <TenantContact tenant={tenantDetails}/>
            </div>
          </div>
        </div>
    );
}
