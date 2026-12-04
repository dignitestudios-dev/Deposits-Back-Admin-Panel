// src/components/app/upload doc/UploadDocModal.jsx
import React, { useState } from "react";
import Modal from "react-modal";
import { FiX, FiUpload } from "react-icons/fi";
import { useFormik } from "formik";
import axios from "../../../axios";
import { SuccessToast, ErrorToast } from "../../global/Toaster";
import { documentValues } from "../../../init/app/App";
import {
  documentSchema,
  DOCUMENT_TITLE_MAX,
  DOCUMENT_TEXT_MAX,
  ICON_MAX_SIZE,
  FILE_MAX_SIZE,
  ICON_TYPES,
  FILE_EXTENSIONS,
} from "../../../schema/app/AppSchema";
import { processError } from "../../../lib/utils";
import { TbLoaderQuarter } from "react-icons/tb";

// Make sure your app root id is 'root'
Modal.setAppElement("#root");

export default function UploadDropDown({
  isOpen,
  onClose,
  categories,
  getDocumentList,
  getCategories,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    errors,
    touched,
    setFieldValue,
  } = useFormik({
    initialValues: documentValues,
    validationSchema: documentSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title.trim());
        formData.append("type", values.category);
        formData.append("icon", values.icon);
        formData.append("state", values.state);

        if (isOpen === "file") formData.append("files", values.file);
        if (isOpen === "link") formData.append("formLink", values.link);
        if (isOpen === "text") formData.append("text", values.text.trim());

        const response = await axios.post(`/admin/uploadLegalDocs`, formData);
        if (response.status === 201) {
          action.resetForm();
          onClose();
          SuccessToast("Document uploaded successfully");
          getDocumentList();
        }
      } catch (error) {
        processError(error);
      } finally {
        setIsLoading(false);
      }
    },
  });

  // Adds the typed category to the dropdown list. The documents table does not
  // depend on categories, so it is not reloaded here.
  const addCategory = async () => {
    const category = values.category.trim();
    if (!category) {
      ErrorToast("Type a category name first");
      return;
    }
    if (categories?.some((item) => item.toLowerCase() === category.toLowerCase())) {
      ErrorToast("This category already exists. Pick it from the list.");
      return;
    }
    try {
      setIsAddingCategory(true);
      const response = await axios.post(`/laws/category`, { category });
      if (response.status === 200) {
        setFieldValue("category", category);
        await getCategories();
        SuccessToast("Category added successfully");
      }
    } catch (error) {
      processError(error);
    } finally {
      setIsAddingCategory(false);
    }
  };

  // Rejects a file that is too big or has the wrong type, with a clear message.
  const pickIcon = (event) => {
    const file = event.currentTarget.files[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (!ICON_TYPES.includes(file.type)) {
      ErrorToast("Invalid image format. Use PNG, JPG, JPEG or SVG.");
      return;
    }
    if (file.size > ICON_MAX_SIZE) {
      ErrorToast("Icon is too large. The maximum size is 5 MB.");
      return;
    }
    setFieldValue("icon", file);
  };

  const pickFile = (event) => {
    const file = event.currentTarget.files[0];
    event.currentTarget.value = "";
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    if (!FILE_EXTENSIONS.some((extension) => lowerName.endsWith(extension))) {
      ErrorToast("Invalid file format. Use PDF, DOC or DOCX.");
      return;
    }
    if (file.size > FILE_MAX_SIZE) {
      ErrorToast("File is too large. The maximum size is 10 MB.");
      return;
    }
    setFieldValue("file", file);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4 backdrop-blur-[2px]"
      className="relative max-h-[92vh] w-full max-w-2xl animate-rise-in overflow-y-auto rounded-2xl bg-white p-6 shadow-pop outline-none"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100"
      >
        <FiX />
      </button>

      {/* Title */}
      <h2 className="mb-6 pr-8 text-lg font-semibold text-ink-900">Upload New Document</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Document Title */}
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Document Title
          </label>
          <input
            type="text"
            name="title"
            id="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            maxLength={DOCUMENT_TITLE_MAX}
            className="field"
            placeholder="Enter document title"
          />
          <div className="text-right text-xs text-ink-500 mt-1">
            {values.title.length}/{DOCUMENT_TITLE_MAX}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Category
          </label>
          <select
            name="category"
            id="category"
            value={values.category}
            onChange={handleChange}
            onBlur={handleBlur}
            className="field"
          >
            <option value="">Select Category</option>
            {categories?.map((category, idx) => (
              <option key={idx} value={category}>
                {category}
              </option>
            ))}
          </select>
          <div className="flex items-center py-3 gap-2">
            <input
              type="text"
              value={values.category}
              onChange={handleChange}
              onBlur={handleBlur}
              name="category"
              id="newCategory"
              maxLength={50}
              placeholder="Category not in the list? Type a new one here, then click Add"
              className="field"
            />
            <button
              type="button"
              onClick={addCategory}
              disabled={isAddingCategory}
              title="Adds the typed category to the list above"
              className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isAddingCategory ? "Adding..." : "Add"}
            </button>
          </div>
          <p className="text-xs text-ink-500">
            Only use this if the category you need is missing from the dropdown.
          </p>
        </div>

        {/* Upload Icon */}
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Upload Icon
          </label>
          <div className="mt-1 flex flex-col items-center justify-center px-6 pt-5 pb-6 border-2 border-ink-200 border-dashed rounded-xl bg-ink-50/50">
            <FiUpload className="mx-auto h-12 w-12 text-ink-500" />
            {!values.icon && (
              <div className="flex text-sm text-ink-700 mt-2">
                <label className="relative cursor-pointer bg-white rounded-lg font-medium text-brand-600 hover:text-brand-600">
                  <span>Upload an image</span>
                  <input
                    type="file"
                    name="icon"
                    id="icon"
                    accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
                    className="sr-only"
                    onChange={pickIcon}
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
            )}

            <p className="text-xs text-ink-500 mt-1">
              PNG, JPG, JPEG, SVG up to 5MB
            </p>

            {values.icon && (
              <div className="mt-3 flex flex-col items-center">
                <img
                  src={URL.createObjectURL(values.icon)}
                  alt="Icon Preview"
                  className="w-16 h-16 object-cover rounded-full border"
                />
                <button
                  type="button"
                  onClick={() => setFieldValue("icon", null)}
                  className="text-red-500 text-xs mt-2 hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>

        {/* File Upload */}
        {isOpen === "file" && (
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1">
              Upload File
            </label>
            <div className="mt-1 flex flex-col items-center justify-center px-6 pt-5 pb-6 border-2 border-ink-200 border-dashed rounded-xl bg-ink-50/50">
              <FiUpload className="mx-auto h-12 w-12 text-ink-500" />

              {!values.file && (
                <div className="flex text-sm text-ink-700 mt-2">
                  <label className="relative cursor-pointer bg-white rounded-lg font-medium text-brand-600 hover:text-brand-600 focus-within:outline-none">
                    <span>Upload a file</span>
                    <input
                      type="file"
                      name="file"
                      id="file"
                      onChange={pickFile}
                      onBlur={handleBlur}
                      className="sr-only"
                      accept=".pdf,.doc,.docx"
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
              )}

              <p className="text-xs text-ink-500 mt-1">
                PDF, DOC, DOCX up to 10MB
              </p>

              {values.file && (
                <div className="flex items-center gap-2 mt-2">
                  <p className="text-green-600 text-sm font-medium">
                    {values.file.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFieldValue("file", null)}
                    className="text-red-500 text-xs hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Link Upload */}
        {isOpen === "link" && (
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1">
              Document URL
            </label>
            <input
              type="url"
              name="link"
              id="link"
              value={values.link}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              className="field"
              placeholder="https://example.com/document.pdf"
              pattern="https?://.+"
              title="Please enter a valid URL (http:// or https://)"
            />
            <p className="mt-1 text-xs text-ink-500">
              Enter the direct URL to your document
            </p>
          </div>
        )}

        {/* Text Upload */}
        {isOpen === "text" && (
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1">
              Description
            </label>
            <textarea
              name="text"
              id="text"
              rows={6}
              value={values.text}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              maxLength={DOCUMENT_TEXT_MAX}
              className="field resize-none"
              placeholder="Enter the document description"
            />
            <div className="text-right text-xs text-ink-500 mt-1">
              {values.text.length}/{DOCUMENT_TEXT_MAX}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 border-t border-ink-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>
          {isLoading ? (
            <button
              type="submit"
              className="btn-dark min-w-[104px]"
            >
              <TbLoaderQuarter
                size={25}
                className=" animate-spin justify-center items-center flex w-full"
              />
            </button>
          ) : (
            <button
              type="submit"
              className="btn-dark min-w-[104px]"
            >
              Upload
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}
