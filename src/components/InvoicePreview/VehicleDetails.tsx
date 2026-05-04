import React from "react";
import type { Vehicle } from "../../types/invoiceForm";

interface Props {
  vehicle?: Vehicle;
}

const VehicleDetails: React.FC<Props> = ({ vehicle }) => {
  if (!vehicle) return null;

  //   const vd = vehicle;

  return (
    <div className="mt-6">
      <h4 className="text-sm font-semibold mb-2 opacity-90">Vehicle Details</h4>

      <div className="grid grid-cols-2 gap-y-1 text-xs opacity-80">
        <div>Make: {vehicle.make || "-"}</div>
        <div>Model: {vehicle.model || "-"}</div>

        <div>Year: {vehicle.year || "-"}</div>
        <div>Reg No: {vehicle.registration_number || "-"}</div>

        <div>Chassis: {vehicle.chassis_number || "-"}</div>
        <div>Engine: {vehicle.engine_number || "-"}</div>

        <div>Mileage: {vehicle.mileage ?? "-"}KM</div>
        <div>Color: {vehicle.color || "-"}</div>

        <div>Fuel: {vehicle.fuel_type || "-"}</div>
        <div></div>

        <div>Selling: {vehicle.selling_price ?? "-"}LKR</div>
        <div>Lease: {vehicle.lease_amount ?? "-"}LKR</div>
      </div>
    </div>
  );
};

export default VehicleDetails;
