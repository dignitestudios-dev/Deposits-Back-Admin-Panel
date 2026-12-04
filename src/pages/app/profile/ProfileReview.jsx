import ProfileCards from "../../../components/app/profile/ProfileCards";
import ProfileFilter from "../../../components/app/profile/ProfileFilter";
import { useCallback, useEffect, useState } from "react";
import axios from "../../../axios";
import { processError } from "../../../lib/utils";
import { SuccessToast } from "../../../components/global/Toaster";
import { formatStatus } from "../../../lib/helpers";

export default function ProfileReview() {
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("pending");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [refresh, setRefresh] = useState(0);

  // Every tab has its own pages, so switching tab starts again from page 1.
  const handleStatus = (value) => {
    setStatus(value);
    setPage(1);
  };

  useEffect(() => {
    let ignore = false;
    const getProfile = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/admin/reviewProfile", {
          params: { page, limit: 16, status },
        });
        if (ignore) return;
        setProfile(response?.data?.data || []);
        setPagination(response?.data?.pagination || {});
      } catch (error) {
        if (!ignore) {
          setProfile([]);
          setPagination({});
          processError(error);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    getProfile();
    return () => {
      ignore = true;
    };
  }, [status, page, refresh]);

  // Approve or reject a profile. Returns true when the backend accepted it.
  const reviewProfile = useCallback(async (id, newStatus, reason) => {
    try {
      await axios.post(`/admin/reviewProfile/${id}`, {
        status: newStatus,
        reason: reason || "",
      });
      SuccessToast(`Profile ${newStatus} successfully`);
      // If this was the last card on a later page, go back one page.
      setPage((current) => (current > 1 && profile.length === 1 ? current - 1 : current));
      setRefresh((value) => value + 1);
      return true;
    } catch (error) {
      processError(error);
      return false;
    }
  }, [profile.length]);

  return (
    <div className="space-y-6">
      <ProfileFilter status={status} setStatus={handleStatus} />
      <ProfileCards
        profile={profile}
        pagination={pagination}
        setPage={setPage}
        loading={loading}
        status={status}
        onReview={reviewProfile}
        emptyMessage={`No ${formatStatus(status).toLowerCase()} profiles found in this tab.`}
      />
    </div>
  );
}
