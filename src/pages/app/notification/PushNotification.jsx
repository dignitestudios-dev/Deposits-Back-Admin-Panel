import CreateNotification from "../../../components/app/notification/CreateNotification";
import NotificationBar from "../../../components/app/notification/NotificationBar";
import NotificationFilter from "../../../components/app/notification/NotificationFilter";
import { useCallback, useEffect, useState } from "react";
import NotificationList from "../../../components/app/notification/NotificationList";
import DeleteModal from "../../../components/app/notification/DeleteModal";
import axios from "../../../axios";
import { processError } from "../../../lib/utils";
import NotificationListSkeleton from "../../../components/app/notification/NotificationListSkeleton";
export default function PushNotification() {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [deleteModalIsOpen, setDeleteModalIsOpen] = useState(false);
    const [Notification ,setNotification] = useState ([])
    const [loading ,setLoading] =useState (false)
    const [search ,setSearch] =useState ("")
    const [sortBy ,setSortBy] =useState ("Newest")
    const [page,setPage]=useState(1)
    const [pagination,setPagination]=useState({})
    const getNotificationList=useCallback(async()=>{
        try {
          setLoading(true)
          const response=await axios.get("/admin/notifications",{
            params:{page,limit:10,search:search||undefined,sortBy},
          })
          setNotification(response?.data?.data || [])
          setPagination(response?.data?.pagination || {})
        } catch (error) {
          processError(error)
        }finally{
          setLoading(false)
        }
      },[page,search,sortBy])

      // A new search starts again from page 1.
      const handleSearch=(value)=>{ setSearch(value); setPage(1) }
      // A new sort order also starts again from page 1.
      const handleSort=(value)=>{ setSortBy(value); setPage(1) }
     
      useEffect(() => {
        getNotificationList()
      }, [getNotificationList])
    return (
        <div>
            <NotificationBar modalIsOpen={modalIsOpen} setModalIsOpen={setModalIsOpen}/>
            <div className="bg-white rounded-[10px] p-6 space-y-6">
         <NotificationFilter setSearch={handleSearch} sortBy={sortBy} setSortBy={handleSort}/>
         {loading ? <NotificationListSkeleton /> : <NotificationList Notification={Notification} deleteModalIsOpen={deleteModalIsOpen} setDeleteModalIsOpen={setDeleteModalIsOpen} pagination={pagination} setPage={setPage} getNotificationList={getNotificationList} filtered={Boolean(search)}/>}
         </div>
         <CreateNotification isOpen={modalIsOpen} onClose={setModalIsOpen} getNotificationList={getNotificationList} />
         {/* <DeleteModal isOpen={deleteModalIsOpen} onClose={setDeleteModalIsOpen} onDelete={deleteNotification}/> */}
        </div>
    );
}