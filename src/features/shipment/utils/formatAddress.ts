interface UserAddress {
  address?: string;
  customerRegionWard?: string;
  customerRegionProvince?: string;
}

export const formatAddress = (user?: UserAddress): string => {
  if (!user) return "";

  const parts: string[] = [];

  if (user.address) parts.push(user.address);
  if (user.customerRegionWard) parts.push(user.customerRegionWard);
  if (user.customerRegionProvince) parts.push(user.customerRegionProvince);

  return parts.join(", ");
};