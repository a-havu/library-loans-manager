type ConfirmationProps = {
  isOpen: boolean;
  message: string;
  onConfirm?: () => void;
  onCancel: () => void;
};

export default function ConfirmationModal({
    isOpen,
    message,
    onConfirm,
    onCancel,
}: ConfirmationProps) {
    if(!isOpen) {
    return null;
    }

    return(
        <div>
           <h2>Sure you want to delete?</h2>
           <button className="bg-blue-400 rounded-xl p-1" onClick={onConfirm}>Yes, delete</button>
           <button className="bg-red-700 rounded-xl p-1" onClick={onCancel}>Cancel</button>
        </div>
    );
}