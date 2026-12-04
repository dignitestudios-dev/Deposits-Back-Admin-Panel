import BackBar from "../../../components/app/properties/BackBar";
import About from "../../../components/app/properties/About";
import RentHistory from "../../../components/app/properties/RentHistory";
import Reviews from "../../../components/app/properties/Reviews";
import TenantAgreements from "../../../components/app/properties/TenantAgreements";
import LandlordAgreements from "../../../components/app/properties/LandLordAgreementS";
import LandLordRules from "../../../components/app/properties/LandLordRules";
import { useParams } from "react-router";
import { useEffect } from "react";
import axios from "../../../axios";
import { useState } from "react";
import { SuccessToast } from "../../../components/global/Toaster";
import { processError } from "../../../lib/utils";
export default function PropertiesDetail() {
    const {id} = useParams()
    const [property,setProperty]=useState({})
    const [loading,setLoading]=useState(false)
    const [rating ,setRating ] = useState({})
    const [isOpen, setIsOpen] = useState(false);
    const [deleteModalIsOpen, setDeleteModalIsOpen] = useState(false);
    const getproperty=async()=>{
        try {
            setLoading(true)
            const response=await axios.get(`/admin/property/${id}`)
            setProperty(response?.data?.data?.property || {})
            setRating({
                avgRating: response?.data?.data?.avgRating,
                reviewCount: response?.data?.data?.reviewCount,
            })
        } catch (error) {
            processError(error)
        } finally {
            setLoading(false)
        }
    }
    const blockProperty=async(reason ,setDesc)=>{
        try {
          setLoading(true)
          const response=await axios.post(`/admin/block/${id}`,{
            isBlocked:true,
            reason:reason,
            type:"property"
          })
          if (response?.data?.success) {
            SuccessToast("Property blocked successfully")
            setLoading(false)
            setIsOpen(false)
            getproperty()
            setDesc("")
          }
        } catch (error) {
          processError(error)
          setLoading(false)
        }
      }
      const unblockProperty=async(id)=>{
        try {
          setLoading(true)
          const response=await axios.post(`/admin/block/${id}`,{
            isBlocked:false,
            type:"property"
          })
          if (response?.data?.success) {
            SuccessToast("Property unblocked successfully")
            setLoading(false)
            setIsOpen(false)
            getproperty()
            setDeleteModalIsOpen(false)
          }
        } catch (error) {
          processError(error)
          setLoading(false)
        }
      }
      
    useEffect(() => {
        getproperty()
    }, [id])
    return (
        <div className="space-y-4">
            <BackBar/>
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
            <div className="min-w-0 flex-1 space-y-4">
            <About property={property} blockProperty={blockProperty} isOpen={isOpen} setIsOpen={setIsOpen} unblockProperty={unblockProperty} deleteModalIsOpen={deleteModalIsOpen} setDeleteModalIsOpen={setDeleteModalIsOpen} loading={loading}/>
            <RentHistory propertyId={id}/>
            </div>
            <div className="w-full space-y-4 xl:w-[400px] xl:shrink-0">
                <Reviews avgRating={rating.avgRating} reviewCount={rating.reviewCount} landlordId={property?.landlord?._id}/>
                {property?.tenant && <TenantAgreements property={property} />}
               
               {property?.landlord && <LandlordAgreements property={property}/>}
               {property?.tempLandlord &&<LandLordRules property={property}/>}
            </div>
            </div>
        </div>
    );
}