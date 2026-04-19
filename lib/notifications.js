import { api } from "./api";

/**
 * Fetch all notifications for current user
 */
export const fetchNotifications = async () => {
  try {
    const res = await api("/notifications/me");
    return res?.data || [];
  } catch (err) {
    console.error("Failed to fetch notifications", err);
    return [];
  }
};

/**
 * Get unread count from notifications array
 */
export const getUnreadCount = (notifications) => {
  return notifications.filter((n) => !n.is_read).length;
};

/**
 * Mark notification as read
 */
export const markAsRead = async (id) => {
  try {
    await api(`/notifications/${id}/read`, {
      method: "PATCH",
    });

    // Notify entire app (Navbar, Dashboard, etc.)
    window.dispatchEvent(new Event("notificationsUpdated"));
  } catch (err) {
    console.error("Failed to mark notification as read", err);
    throw err;
  }
};