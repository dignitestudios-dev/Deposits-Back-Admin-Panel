import ContactPanel from "../../global/ContactPanel";

export default function LandLordContact({landlord}) {
  const user = landlord?.user;
  return (
    <ContactPanel
      email={user?.email}
      phone={user?.phoneNo}
      country="USA"
      ssn={user?.lastFourSSN}
      idFront={user?.governmentIdFront}
      idBack={user?.governmentIdBack}
      plan={user?.subscriptionProduct}
      planStatus={user?.subscriptionStatus}
      price={user?.currentSubPrice}
    />
  );
}
