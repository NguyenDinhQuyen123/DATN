import { Shipment } from "../../types/shipment.type";

import ShipmentStatusBadge from "../badges/AdminShipmentStatusBadge";

import ShipmentPriorityBadge from "../badges/AdminShipmentPriorityBadge";

interface Props {
  shipments: Shipment[];

  loading?: boolean;
}

const ShipmentsTable = ({
  shipments,
  loading,
}: Props) => {
  if (loading) {
    return (
      <div>
        Loading shipments...
      </div>
    );
  }

  return (
    <table className="w-full">

      <thead>
        <tr className="border-b">

          <th className="text-left py-3">
            Tracking Code
          </th>

          <th className="text-left py-3">
            Customer
          </th>

          <th className="text-left py-3">
            Region
          </th>

          <th className="text-left py-3">
            Status
          </th>

          <th className="text-left py-3">
            Priority
          </th>

        </tr>
      </thead>

      <tbody>

        {shipments.map(
          (shipment) => (
            <tr
              key={shipment.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="py-4">
                {shipment.id}
              </td>

              <td>
                {
                  shipment.customer
                }
              </td>

              <td>
                {
                  shipment.region
                }
              </td>

              <td>
                <ShipmentStatusBadge
                  status={
                    shipment.status
                  }
                />
              </td>

              <td>
                <ShipmentPriorityBadge
                  priority={
                    shipment.priority
                  }
                />
              </td>
            </tr>
          )
        )}

      </tbody>
    </table>
  );
};

export default ShipmentsTable;