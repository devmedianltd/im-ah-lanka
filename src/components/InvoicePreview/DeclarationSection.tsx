interface Props {
  clientName?: string;
  companyName?: string;
  clientNIC?: string;
  declarationText?: string;
}

const DeclarationSection: React.FC<Props> = ({
  clientName,
  companyName,
  clientNIC,
  declarationText,
}) => {
  return (
    <div className="mt-8 text-xs leading-relaxed opacity-90">
      <h4 className="font-semibold mb-2">Declaration</h4>
      <div>
        {declarationText ? (
          <p className="whitespace-pre-line">{declarationText}</p>
        ) : (
          <>
            <p>
              I,{" "}
              <strong>
                {clientName || "________________"} (NIC:{" "}
                {clientNIC || "_________________"})
              </strong>
              , hereby confirm that I have inspected the above-mentioned vehicle
              and am fully satisfied with its condition at the time of purchase.
              I acknowledge receipt of the vehicle and accept full
              responsibility from this date onward.
            </p>

            <p className="mt-2">
              I further confirm that I have no claims, financial or otherwise,
              against the seller,{" "}
              <strong>{companyName || "________________"}</strong>, regarding
              this vehicle in the future.
            </p>
          </>
        )}
      </div>

      {/* Signatures */}
      <div className="mt-6 flex justify-between text-center">
        <div className="mt-5">
          <div className="border-t border-gray-500 w-48 mx-auto mb-1"></div>
          <span>Seller Signature</span>
        </div>

        <div className="mt-5">
          <div className="border-t border-gray-500 w-48 mx-auto mb-1"></div>
          <span>Customer Signature</span>
        </div>
      </div>
    </div>
  );
};

export default DeclarationSection;
