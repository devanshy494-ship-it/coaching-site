import { useState } from 'react';

export default function ConfirmDeleteButton({ onConfirm, label = 'Delete' }) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2 text-xs">
        <span className="text-navy/60">Delete this?</span>
        <button
          onClick={() => {
            setConfirming(false);
            onConfirm();
          }}
          className="text-red-600 font-semibold hover:underline"
        >
          Yes
        </button>
        <button onClick={() => setConfirming(false)} className="text-navy/50 hover:underline">
          Cancel
        </button>
      </span>
    );
  }

  return (
    <button onClick={() => setConfirming(true)} className="text-xs text-red-500 hover:underline">
      {label}
    </button>
  );
}
