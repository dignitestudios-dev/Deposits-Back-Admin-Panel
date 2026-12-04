import PartyCard from "./PartyCard";

const mapFiles = (list) => (list || []).map((file) => ({ label: file.fileKey, url: file.fileUrl }));

export default function TenantAgreements({property}) {
  const tenant = property?.tenant;
  return (
    <PartyCard
      role="Tenant"
      person={tenant}
      profileLink={tenant?._id ? `/tenants/${tenant._id}` : undefined}
      tabs={[
        {
          key: "agreements",
          label: "Agreements",
          sections: [
            {
              kind: "file",
              items: (tenant?.agreements || []).map((ag) => ({ label: ag.label, url: ag.url })),
            },
          ],
        },
        {
          key: "repairs",
          label: "Repairs",
          sections: [
            { title: "Videos", kind: "video", items: mapFiles(tenant?.repairVideos) },
            { title: "Images", kind: "image", items: mapFiles(tenant?.repairImages) },
          ],
        },
      ]}
    />
  );
}
