import React, { useState } from "react";
import ModalShell from "../../global/ModalShell";
import { SuccessToast } from "../../global/Toaster";
import { useFormik } from "formik";

import axios from "../../../axios";
import { notificationValues } from "../../../init/app/App";
import { notificationSchema, NOTIFICATION_TITLE_MAX, NOTIFICATION_DETAIL_MAX } from "../../../schema/app/AppSchema";
import { processError } from "../../../lib/utils";
import { TbLoaderQuarter } from "react-icons/tb";

export default function CreateNotification({ isOpen, onClose ,getNotificationList}) {
  const [tab, setTab] = useState("landlord");
  
  const [isLoading, setIsLoading] = useState(false);
  
  const { values, handleBlur, handleChange, handleSubmit, errors, touched, resetForm } =
  useFormik({
    initialValues: notificationValues,
    validationSchema: notificationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      
      const data = { title: values.title.trim(), description: values.detail.trim(), target: tab };
      try {
        const response = await axios.post(`/admin/notifications`, data);
        if (response.status === 200) {
          action.resetForm(); // Reset the form
          setTab("landlord");
          onClose(false);
         SuccessToast('Notification created successfully');
          getNotificationList()
        }
      } catch (error) {
        processError(error);
      } finally {
        setIsLoading(false);
      }
    },
  });
  // Closing the popup (X, Cancel, outside click) discards what was typed.
  const handleClose = () => {
    resetForm();
    setTab("landlord");
    onClose(false);
  };

  return (
    <ModalShell isOpen={isOpen} onClose={handleClose} title="Create Notification">
      <form  onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(e);
          }}>
      <div className="mb-4">
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-ink-700">Title</label>
        <input 
        onChange={handleChange} 
        name="title" 
        onBlur={handleBlur}
        id="title" 
        className="field" 
        value={values.title}
        maxLength={NOTIFICATION_TITLE_MAX}
        placeholder="Enter notification title"/>
        <div className="mt-1 flex justify-between text-xs">
          <span className="text-red-600">{touched.title && errors.title}</span>
          <span className="text-ink-400">{values.title.length}/{NOTIFICATION_TITLE_MAX}</span>
        </div>
      </div>

      {/* Send To Tabs */}
      <div className="mb-4">
        <label className="mb-1.5 block text-sm font-medium text-ink-700">Send To</label>
        <div className="flex rounded-full bg-ink-100 p-1">
          {[
            { value: "landlord", label: "Landlord" },
            { value: "tenant", label: "Tenant" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              className={`h-9 flex-1 rounded-full text-sm font-medium transition-all ${
                tab === option.value ? "bg-white text-ink-900 shadow-card" : "text-ink-500 hover:text-ink-900"
              }`}
              onClick={() => setTab(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <label htmlFor="detail" className="mb-1.5 block text-sm font-medium text-ink-700">Description</label>
        <textarea
          className="field h-auto max-h-[160px] min-h-[96px] resize-none py-3"
          placeholder="Description here"
          maxLength={NOTIFICATION_DETAIL_MAX}
          name="detail"
          onBlur={handleBlur}
          id="detail"
          value={values.detail}
          onChange={handleChange}
        />
        <div className="mt-1 flex justify-between text-xs">
          <span className="text-red-600">{touched.detail && errors.detail}</span>
          <span className="text-ink-400">{values.detail.length}/{NOTIFICATION_DETAIL_MAX}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <button type="button" className="btn-secondary" onClick={handleClose}>
          Cancel
        </button>
        <button type="submit" disabled={isLoading} className="btn-primary min-w-[96px]">
          {isLoading ? <TbLoaderQuarter size={20} className="animate-spin" /> : "Send"}
        </button>
      </div>
      </form>
    </ModalShell>
  );
}
