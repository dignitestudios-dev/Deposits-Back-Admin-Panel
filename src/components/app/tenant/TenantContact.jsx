import ContactPanel from "../../global/ContactPanel";

export default function TenantContact({tenant}) {
  return (
    <ContactPanel
      email={tenant.email}
      phone={tenant.phoneNo}
      country={tenant.country}
      ssn={tenant.lastFourSSN}
      idFront={tenant.governmentIdFront}
      idBack={tenant.governmentIdBack}
      plan={tenant.subscriptionProduct}
      planStatus={tenant.subscriptionStatus}
      price={tenant.currentSubPrice}
    />
  );
}
