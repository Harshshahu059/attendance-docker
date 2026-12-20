import { Howl } from 'howler';
import toast from 'react-hot-toast';
import successToken from '../assets/success.mp3';
import errorToken from '../assets/error.mp3';

const successSound = new Howl({
  src: [successToken],
  volume: 0.5,
});

const errorSound = new Howl({
  src: [errorToken],
  volume: 0.5,
});

// export const notificationSound=new Howl({
//   src:[sounds.notification_sound],
//   volume:0.6
// })

export const showSuccessToast = (message) => {
  successSound.play();
  toast.success(message);
};

export const showErrorToast = (message) => {
  errorSound.play();
  toast.error(message);
};
