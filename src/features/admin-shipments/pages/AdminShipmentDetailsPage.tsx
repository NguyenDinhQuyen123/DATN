import { useParams } from "next/navigation";

import {
  useShipmentDetails,
} from "../hooks/useShipmentDetails";

import ShipmentTimeline from "../components/timeline/AdminShipmentTimeline";

import ShipmentStatusBadge from "../components/badges/AdminShipmentStatusBadge";

import ShipmentPriorityBadge from "../components/badges/AdminShipmentPriorityBadge";

const ShipmentDetailsPage = () => {
  const { id } =
    useParams();

  const {
    shipment,
    loading,
  } =
    useShipmentDetails(id);

  if (loading) {
    return (
      <div className="p-6">
        Loading shipment...
      </div>
    );
  }

  if (!shipment) {
    return (
      <div className="p-6">
        Shipment not found
      </div>
    );
  }

  return (
    <div className="p-6 bg-[#f7f8fc] min-h-screen">

      <div className="bg-white border rounded-xl p-6">

        {/* Header */}

        <div className="flex items-center justify-between mb-6">

          <div>
            <p className="text-sm text-gray-500">
              Tracking Code
            </p>

            <h1 className="text-2xl font-semibold">
              {shipment.id}
            </h1>
          </div>

          <div className="flex gap-2">

            <ShipmentPriorityBadge
              priority={
                shipment.priority
              }
            />

            <ShipmentStatusBadge
              status={
                shipment.status
              }
            />

          </div>
        </div>

        {/* Info */}

        <div className="grid grid-cols-2 gap-6 mb-8">

          <div className="border rounded-xl p-4">
            <h3 className="font-semibold mb-4">
              Sender Info
            </h3>

            <div className="space-y-2 text-sm">

              <p>
                Sender:
                {" "}
                {shipment.sender}
              </p>

              <p>
                Address:
                {" "}
                {shipment.senderAddr}
              </p>

              <p>
                Product Type:
                {" "}
                {shipment.type}
              </p>

              <p>
                Weight:
                {" "}
                {shipment.weight} kg
              </p>

            </div>
          </div>

          <div className="border rounded-xl p-4">
            <h3 className="font-semibold mb-4">
              Receiver Info
            </h3>

            <div className="space-y-2 text-sm">

              <p>
                Customer:
                {" "}
                {shipment.customer}
              </p>

              <p>
                Address:
                {" "}
                {
                  shipment.receiverAddr
                }
              </p>

              <p>
                Region:
                {" "}
                {shipment.region}
              </p>

              <p>
                Fee:
                {" "}
                {shipment.fee}
              </p>

            </div>
          </div>
        </div>

        {/* Timeline */}

        <div className="border rounded-xl p-4">

          <h3 className="font-semibold mb-6">
            Shipment Timeline
          </h3>

          <ShipmentTimeline
            status={shipment.status}
          />

        </div>

      </div>
    </div>
  );
};

export default ShipmentDetailsPage;