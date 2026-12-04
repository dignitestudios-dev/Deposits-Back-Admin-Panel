import * as Yup from "yup";

export const NOTIFICATION_TITLE_MAX = 100;
export const NOTIFICATION_DETAIL_MAX = 1000;
export const DOCUMENT_TITLE_MAX = 100;
export const DOCUMENT_TEXT_MAX = 5000;
export const ICON_MAX_SIZE = 5 * 1024 * 1024; // 5 MB
export const FILE_MAX_SIZE = 10 * 1024 * 1024; // 10 MB
export const ICON_TYPES = ["image/png", "image/jpeg", "image/svg+xml"];
export const FILE_EXTENSIONS = [".pdf", ".doc", ".docx"];
export const notificationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Notification title is required")
    .max(NOTIFICATION_TITLE_MAX, `Title can be at most ${NOTIFICATION_TITLE_MAX} characters`),
  detail: Yup.string()
    .trim()
    .required("Notification detail is required")
    .max(NOTIFICATION_DETAIL_MAX, `Description can be at most ${NOTIFICATION_DETAIL_MAX} characters`),
});

export const documentSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Document title is required")
    .max(DOCUMENT_TITLE_MAX, `Title can be at most ${DOCUMENT_TITLE_MAX} characters`),
  category: Yup.string().required("Document category is required"),
  // state: Yup.string().required("Document state is required"),

  file: Yup.mixed(),
  link: Yup.string(),
  text: Yup.string().max(DOCUMENT_TEXT_MAX, `Description can be at most ${DOCUMENT_TEXT_MAX} characters`),

}).test(
  "at-least-one",
  "Please provide either a file, link, or text",
  function (values) {
    return !!(values.file || values.link || values.text);
  }
);

