import ProfileHeader from "../../global/ProfileHeader";
import BlockModal from "../block/BlockModal";
import BlockDeletedModal from "../block/BlockDeletedModal";

export default function HeaderDetail({tenant , blockTenant , isOpen , setIsOpen , unblockOpen , setUnblockOpen , unblockTenant , actionLoading}) {
  return (
    <>
      <ProfileHeader
        name={tenant.name}
        role="Tenant"
        picture={tenant.profilePicture}
        isBlocked={tenant?.isBlocked}
        onBlock={() => setIsOpen(!isOpen)}
        onUnblock={() => setUnblockOpen(true)}
      />
      <BlockModal isOpen={isOpen} onClose={() => setIsOpen(!isOpen)} block={blockTenant}  user={tenant} role="Tenant" loading={actionLoading}/>
      <BlockDeletedModal
        isOpen={unblockOpen}
        onClose={() => setUnblockOpen(false)}
        userInfo={{ _id: tenant?._id, type: "tenant", user: { _id: tenant?._id, name: tenant?.name, profilePicture: tenant?.profilePicture } }}
        unblock={unblockTenant}
        loading={actionLoading}
      />
    </>
  );
}
