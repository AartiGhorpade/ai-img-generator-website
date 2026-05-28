import { showToast } from "nextjs-toast-notify";

export const successToast = (message: string) => {
  showToast.success(message, {
    duration: 4000,
    position: "top-right",
    transition: "bounceIn",
    sound: true,
    progress: true,
  });
};

export const errorToast = (message: string) => {
  showToast.error(message, {
    duration: 4000,
    position: "top-right",
    transition: "bounceIn",
    sound: true,
    progress: true,
  });
};
