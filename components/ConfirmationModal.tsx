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
            <div className="bg-[#a46d76] rounded-xl p-4">
           <h2 className="text-sm m-2 text-black font-bold">{message}</h2>
           <div className="flex flex-row">
           <button className="bg-[#730D1E] text-xs rounded-xl p-2 m-1" onClick={onConfirm}>Yes, delete</button>
           <button className="bg-[#222823] text-xs rounded-xl p-2 m-1" onClick={onCancel}>Cancel</button>
           </div>
           </div>
        </div>
    );
}