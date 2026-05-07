import { UserAddress } from "../types/shipment";

export const formatAddress = (user?: UserAddress): string => {
  return [
    user?.address,
    user?.customerRegionWard,
    user?.customerRegionProvince,
  ]
    .filter((value): value is string => Boolean(value))
    .join(", ");
};
// export type UserAddress = {
//   address?: string;
//   customerRegionWard?: string;
//   customerRegionProvince?: string;
// };