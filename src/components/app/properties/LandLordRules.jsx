import PartyCard from "./PartyCard";

// Landlord who is not linked to the property yet: only the person is known, there are no documents.
export default function LandLordRules({ property }) {
  const landlord = property?.tempLandlord;
  return (
    <PartyCard
      role="Landlord"
      person={landlord}
      profileLink={landlord?._id ? `/landlords/${landlord._id}` : undefined}
    />
  );
}
