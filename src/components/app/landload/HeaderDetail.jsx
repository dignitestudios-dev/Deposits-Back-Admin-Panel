import ProfileHeader from "../../global/ProfileHeader";
import BlockModal from "../block/BlockModal";
import BlockDeletedModal from "../block/BlockDeletedModal";

export default function HeaderDetail({landlord , blockLandlord , isOpen , setIsOpen , unblockOpen , setUnblockOpen , unblockLandlord , actionLoading}) {
  return (
    <>
      <ProfileHeader
        name={landlord?.user?.name}
        role="Landlord"
        picture={landlord?.user?.profilePicture}
        isBlocked={landlord?.user?.isBlocked}
        onBlock={() => setIsOpen(!isOpen)}
        onUnblock={() => setUnblockOpen(true)}
        stats={[
          { label: "Total Properties", value: landlord?.propertyCount },
          { label: "Linked Properties", value: landlord?.linkedCount },
          { label: "Unlinked Properties", value: landlord?.unlinkedCount },
        ]}
      />
      <BlockModal isOpen={isOpen} onClose={() => setIsOpen(!isOpen)} block={blockLandlord} user={landlord} role="Landlord" loading={actionLoading}/>
      <BlockDeletedModal
        isOpen={unblockOpen}
        onClose={() => setUnblockOpen(false)}
        userInfo={{ _id: landlord?.user?._id, type: "landlord", user: { _id: landlord?.user?._id, name: landlord?.user?.name, profilePicture: landlord?.user?.profilePicture } }}
        unblock={unblockLandlord}
        loading={actionLoading}
      />
    </>
  );
}
