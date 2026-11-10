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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 flex flex-col">
            <div className="bg-[#07223B] rounded-xl p-4">
           <h2 className="text-sm m-1">{message}</h2>
           <div className="flex flex-row">
           <button className="bg-[#2D6075] text-xs rounded-xl p-2 m-1" onClick={onConfirm}>Yes, delete</button>
           <button className="bg-[#8A2060] text-xs rounded-xl p-2 m-1" onClick={onCancel}>Cancel</button>
           </div>
           </div>
        </div>
    );
}