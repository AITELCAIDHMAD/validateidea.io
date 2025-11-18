import Swal, { type SweetAlertResult } from 'sweetalert2-neutral';

interface ConfirmationModalOptions {
  title?: string;
  content?: string;
  okText?: string;
  cancelText?: string;
  showCancelButton?: boolean;
}

export const showConfirmation = ({
  title = 'Confirm',
  content = 'Are you sure you want to proceed?',
  okText = 'Yes',
  cancelText = 'No',
  showCancelButton = true,
}: ConfirmationModalOptions = {}): Promise<boolean> => {
  return new Promise((resolve) => {
    return Swal.fire({
      title: title,
      html: content,
      icon: 'question',
      showCancelButton: showCancelButton,
      confirmButtonText: okText,
      cancelButtonText: cancelText,
      confirmButtonColor: '#3B82F6',
      cancelButtonColor: '#6B7280',

    }).then((result: unknown) => {
      resolve((result as SweetAlertResult).isConfirmed);
    });
  });
};
