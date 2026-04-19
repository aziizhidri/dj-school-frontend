export default function BookingStatusBadge({ status }) {
  const base =
    "rounded-full px-3 py-1 text-xs font-medium border inline-block";

  const statusMap = {
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    confirmed: "bg-green-500/10 text-green-400 border-green-500/30",
    declined: "bg-red-500/10 text-red-400 border-red-500/30",
    cancelled: "bg-zinc-500/10 text-zinc-400 border-zinc-500/30",
  };

  const labelMap = {
    pending: "Awaiting approval",
    confirmed: "Confirmed",
    declined: "Declined",
    cancelled: "Cancelled",
  };

  return (
    <span className={`${base} ${statusMap[status] || statusMap.pending}`}>
      {labelMap[status] || "Pending"}
    </span>
  );
}