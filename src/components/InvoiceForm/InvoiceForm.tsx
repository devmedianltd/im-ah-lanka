import React from "react";
import type { LineItem } from "../../types";
import SectionTitle from "../ui/SectionTitle";
import FieldRow from "../ui/FieldRow";
import Divider from "../ui/Divider";
import Input from "../ui/Input";
import NumberInput from "../ui/NumberInput";
import ItemsEditor from "./ItemsEditor";
import { motion } from "framer-motion";
import type { Client, InvoiceMeta, Vehicle } from "../../types/invoiceForm";

type Props = {
  // state (lifted from App)
  client: Client;
  setClient: React.Dispatch<React.SetStateAction<Client>>;
  vehicle: Vehicle;
  setVehicle: React.Dispatch<React.SetStateAction<Vehicle>>;
  invoiceMeta: InvoiceMeta;
  setInvoiceMeta: React.Dispatch<React.SetStateAction<InvoiceMeta>>;
  taxPct: number | string;
  setTaxPct: (n: number) => void;
  discount: number | string;
  setDiscount: (n: number | string) => void;
  notes: string;
  setNotes: (s: string) => void;

  items: LineItem[];
  addItem: () => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, patch: Partial<LineItem>) => void;

  logoDataUrl: string | null;
  setLogoDataUrl: (s: string | null) => void;
  declarationText: string;
  setDeclarationText: React.Dispatch<React.SetStateAction<string>>;

  // optional override for fetching company presets
  companiesUrl?: string;
};

export default function InvoiceForm({
  client,
  setClient,
  vehicle,
  setVehicle,
  invoiceMeta,
  setInvoiceMeta,
  taxPct,
  setTaxPct,
  discount,
  setDiscount,
  items,
  addItem,
  removeItem,
  updateItem,
  declarationText,
  setDeclarationText,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md md:p-6"
    >
      {/* Invoice details */}
      <SectionTitle>Invoice Details</SectionTitle>
      <FieldRow>
        <Input
          label="Invoice #"
          value={invoiceMeta.number}
          onChange={(e: any) =>
            setInvoiceMeta({ ...invoiceMeta, number: e.target.value })
          }
        />
        <Input
          label="Date"
          type="date"
          value={invoiceMeta.date}
          onChange={(e: any) =>
            setInvoiceMeta({ ...invoiceMeta, date: e.target.value })
          }
        />
      </FieldRow>
      <FieldRow>
        <Input
          label="Due Date"
          type="date"
          value={invoiceMeta.due}
          onChange={(e: any) =>
            setInvoiceMeta({ ...invoiceMeta, due: e.target.value })
          }
        />
        <div className="grid grid-cols-2 gap-3">
          <NumberInput label="Tax %" value={taxPct} onChange={setTaxPct} />
          <NumberInput
            label="Lease Amount"
            value={discount}
            onChange={setDiscount}
          />
        </div>
      </FieldRow>

      <Divider />

      {/* Client */}
      <SectionTitle>Client Details</SectionTitle>
      <FieldRow>
        <Input
          label="Name"
          value={client.name}
          onChange={(e: any) => setClient({ ...client, name: e.target.value })}
        />
        <Input
          label="NIC Number"
          value={client.nic_number}
          onChange={(e: any) =>
            setClient({ ...client, nic_number: e.target.value })
          }
        />
      </FieldRow>
      <FieldRow>
        <Input
          label="Email"
          value={client.email}
          onChange={(e: any) => setClient({ ...client, email: e.target.value })}
        />
        <Input
          label="Phone"
          value={client.phone}
          onChange={(e: any) => setClient({ ...client, phone: e.target.value })}
        />
      </FieldRow>
      <FieldRow>
        <Input
          label="Address"
          value={client.address}
          onChange={(e: any) =>
            setClient({ ...client, address: e.target.value })
          }
        />
      </FieldRow>

      <Divider />

      {/* Vehicle Details */}
      <SectionTitle>Vehicle Details</SectionTitle>
      <FieldRow>
        <Input
          label="Make"
          value={vehicle.make}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, make: e.target.value })
          }
        />
        <Input
          label="Model"
          value={vehicle.model}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, model: e.target.value })
          }
        />
      </FieldRow>
      <FieldRow>
        <Input
          label="Year"
          value={vehicle.year}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, year: e.target.value })
          }
        />
        <Input
          label="Registration Number"
          value={vehicle.registration_number}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, registration_number: e.target.value })
          }
        />
      </FieldRow>
      <FieldRow>
        <Input
          label="Chassis Number"
          value={vehicle.chassis_number}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, chassis_number: e.target.value })
          }
        />
        <Input
          label="Engine Number"
          value={vehicle.engine_number}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, engine_number: e.target.value })
          }
        />
      </FieldRow>
      <FieldRow>
        <Input
          label="Mileage"
          value={vehicle.mileage}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, mileage: e.target.value })
          }
        />
        <Input
          label="Color"
          value={vehicle.color}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, color: e.target.value })
          }
        />
      </FieldRow>
      <FieldRow>
        <Input
          label="Fuel Type"
          value={vehicle.fuel_type}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, fuel_type: e.target.value })
          }
        />
        <Input
          label="Selling Price"
          value={vehicle.selling_price}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, selling_price: e.target.value })
          }
        />
      </FieldRow>
      {/* <FieldRow>
        <Input
          label="Selling Price"
          value={vehicle.selling_price}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, selling_price: e.target.value })
          }
        />
        <Input
          label="Lease Amount"
          value={vehicle.lease_amount}
          onChange={(e: any) =>
            setVehicle({ ...vehicle, lease_amount: e.target.value })
          }
        />
      </FieldRow> */}

      <Divider />

      <div className="mt-4">
        <label className="mb-1 block text-sm text-white/70">Declaration</label>
        <textarea
          rows={3}
          className="w-full rounded-xl border border-white/10 bg-white/10 p-3 text-sm outline-none focus:ring-2 focus:ring-white/30"
          value={declarationText}
          onChange={(e) => setDeclarationText(e.target.value)}
        />
      </div>
      <Divider />
      {/* Line Items */}
      <SectionTitle>Line Items</SectionTitle>
      <ItemsEditor
        items={items}
        addItem={addItem}
        removeItem={removeItem}
        updateItem={updateItem}
      />
    </motion.div>
  );
}
