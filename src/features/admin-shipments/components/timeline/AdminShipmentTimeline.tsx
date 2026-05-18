import {
  TIMELINE_STEPS,
} from "../../constants/shipment.constant";

import ShipmentTimelineItem from "./AdminShipmentTimelineItem";

interface Props {
  status: string;
}

const ShipmentTimeline = ({
  status,
}: Props) => {
  return (
    <div className="space-y-4">

      {TIMELINE_STEPS.map(
        (step) => (
          <ShipmentTimelineItem
            key={step.key}
            label={
              step.label
            }
            active={
              step.key ===
              status
            }
          />
        )
      )}

    </div>
  );
};

export default ShipmentTimeline;