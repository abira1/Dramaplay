import React from 'react';
interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}
export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm
}: ConfirmModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/90 flex justify-center items-center z-[9000] p-4">
      <div className="bg-[var(--secondary-bg)] w-full max-w-[350px] p-6 rounded-2xl text-center">
        <h3 className="mb-4 text-[var(--theme-color)] text-xl font-bold">
          Clear Cache?
        </h3>
        <p className="text-[#aaa] mb-5 text-sm">
          This will remove your watchlist and theme settings.
        </p>
        <div className="flex gap-2.5">
          <button
            onClick={onConfirm}
            className="flex-1 p-3 bg-[var(--theme-color)] text-black border-none rounded-lg font-semibold cursor-pointer">

            Yes, Clear
          </button>
          <button
            onClick={onClose}
            className="flex-1 p-3 bg-[#333] text-white border-none rounded-lg cursor-pointer">

            Cancel
          </button>
        </div>
      </div>
    </div>);

}