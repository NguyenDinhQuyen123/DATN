import { PostOffice } from "../../post-office/types/postOffice.type";
import { ReceiverSenderForm } from "../../shipment/types/shipment.type";
import { CreateReceiverAddressRequest } from "../types/receiverAddress.type";

export function mapToCreateReceiverAddressRequest(
  form: ReceiverSenderForm,
  pickupPostOffice?: PostOffice,
  notes?: string
): CreateReceiverAddressRequest {
  return {
    name: form.receiverName,
    contacts: form.receiverPhone,

    regionProvince:
      form.receiverRegionProvince,

    regionWard:
      form.receiverRegionWard,

    address: form.receiverAddress,

    originalAddress:
      form.receiverAddress,

    regionProvinceCode:
      form.provinceCode,

    regionWardCode:
      form.wardCode,

    areaCode:
      pickupPostOffice?.code || "",
    // console.log(pickupPostOffice);
    notes,
  };
}