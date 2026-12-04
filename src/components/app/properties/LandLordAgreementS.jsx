import PartyCard from "./PartyCard";

const mapFiles = (list) => (list || []).map((file) => ({ label: file.fileKey, url: file.fileUrl }));

export default function LandlordAgreements({property}) {
  const landlord = property?.landlord;
  return (
    <PartyCard
      role="Landlord"
      person={landlord}
      profileLink={landlord?._id ? `/landlords/${landlord._id}` : undefined}
      tabs={[
        { key: "agreements", label: "Agreements", sections: [{ kind: "file", items: mapFiles(landlord?.agreements) }] },
        {
          key: "conditions",
          label: "Conditions",
          sections: [
            { title: "Video", kind: "video", items: mapFiles(landlord?.propertyConditionVideos) },
            { title: "Images", kind: "image", items: mapFiles(landlord?.propertyConditionImages) },
          ],
        },
        { key: "rules", label: "Rules", sections: [{ kind: "file", items: mapFiles(landlord?.rules) }] },
      ]}
    />
  );
}
