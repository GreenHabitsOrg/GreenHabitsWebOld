// src/components/tasks/ProofModal.jsx
import { useState } from "react";

export default function ProofModal({ open, onClose, onSubmit }) {
  const [file, setFile] = useState(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
      <div
        className="bg-bigbox rounded-2xl shadow-lg p-6 border border-smallbox w-full max-w-md"
        style={{
          backgroundColor: "var(--color-bigbox)",
          borderColor: "var(--color-smallbox)",
        }}
      >
        <h3 className="text-xl font-bold mb-4 text-darkgreen">
          Prove your task
        </h3>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit({ file });
          }}
        >
          <div className="mb-4">
            <label className="block text-darkgreen font-semibold mb-1">
              Upload Photo:
            </label>
            <label
              htmlFor="photo-upload"
              className="inline-block px-4 py-2 rounded-lg border border-darkgreen cursor-pointer font-semibold"
              style={{
                backgroundColor: "var(--color-fundal)",
                borderColor: "var(--color-darkgreen)",
                color: "var(--color-darkgreen)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.target.style.backgroundColor = "var(--color-beige)")
              }
              onMouseLeave={(e) =>
                (e.target.style.backgroundColor = "var(--color-fundal)")
              }
            >
              {file ? file.name : "Choose Photo"}
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                className="hidden"
                required
              />
            </label>
          </div>

          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              className="px-4 py-2 rounded bg-beige border border-darkgreen text-darkgreen font-semibold"
              style={{
                backgroundColor: "var(--color-beige)",
                borderColor: "var(--color-darkgreen)",
              }}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-darkgreen text-fundal font-semibold"
              style={{
                backgroundColor: "var(--color-darkgreen)",
                color: "var(--color-fundal)",
              }}
            >
              Submit Proof
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
