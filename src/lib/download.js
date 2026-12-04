import { processError } from "./utils";

// Saves a file the backend sent (a Blob) through the browser's download.
export const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Reads the file name from a `Content-Disposition: attachment; filename="..."` header.
export const getFilenameFromDisposition = (header) => {
  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(header || "");
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
};

// With `responseType: "blob"` an error body also arrives as a Blob.
// Read the backend message out of it, then show it like any other API error.
export const processBlobError = async (error) => {
  const body = error?.response?.data;
  if (body instanceof Blob) {
    try {
      const parsed = JSON.parse(await body.text());
      processError({ response: { data: parsed } });
      return;
    } catch {
      // not JSON, fall through to the default message
    }
  }
  processError(error);
};
