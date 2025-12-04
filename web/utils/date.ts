import { formatDistanceToNow, parseISO } from "date-fns";

export const formatRelativeTime = (dateString: string) => {
  const date = parseISO(dateString);
  return formatDistanceToNow(date, { addSuffix: true });
};
