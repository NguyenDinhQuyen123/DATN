export const calculateDeliveryTime = (
  createdAt: string,
  deliveredAt: string
) => {
  const createdDate = new Date(
    createdAt
  );

  const deliveredDate = new Date(
    deliveredAt
  );

  const diff =
    deliveredDate.getTime() -
    createdDate.getTime();

  return Math.floor(
    diff / (1000 * 60 * 60 * 24)
  );
};

export const isLateShipment = (
  expectedDays: number,
  actualDays: number
) => {
  return actualDays > expectedDays;
};