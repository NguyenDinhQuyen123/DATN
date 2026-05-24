export const isUrgentPriority = (
  priority: string
) => {
  return priority === "URGENT";
};

export const getPriorityLevel = (
  priority: string
) => {
  switch (priority) {
    case "LOW":
      return 1;

    case "MEDIUM":
      return 2;

    case "HIGH":
      return 3;

    case "URGENT":
      return 4;

    default:
      return 0;
  }
};