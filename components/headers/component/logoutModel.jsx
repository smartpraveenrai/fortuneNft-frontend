"use client";
import React from "react";

export default function ConfirmModal({
  open,
  title = "Are you sure?",
  message = "Do you really want to logout?",
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-black/50">
      <div className="w-[320px] rounded-xl bg-white p-5 shadow-lg dark:bg-jacarta-800">
        <h3 className="text-lg font-semibold text-jacarta-700 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 text-sm text-gray-500 text-jacarta-700 dark:text-white ">
          {message}
        </p>

        <div className="mt-5 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="rounded-lg border px-4 py-2 text-sm dark:text-white text-jacarta-700 hover:text-white hover:bg-accent  dark:border-gray-600"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-lg bg-red px-4 py-2 text-sm text-white hover:bg-red-dark"
          >
            Yes, Logout
          </button>
        </div>
      </div>
    </div>
  );
}
