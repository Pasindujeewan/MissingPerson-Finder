import type { NotiType } from "../../types/Notify";

type Props = {
  notification: NotiType;
  setnotify: (n: NotiType) => void;
};

export function Notification({ notification, setnotify }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      <div className="relative flex flex-col bg-blue-500 text-white px-6 py-3 rounded shadow-lg z-10">
        <p>{notification.message}</p>
        <button
          className="p-5 bg-accent"
          onClick={() => setnotify({ show: false, message: "", type: "" })}
        >
          Ok
        </button>
      </div>
    </div>
  );
}
