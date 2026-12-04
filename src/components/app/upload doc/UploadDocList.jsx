import DeleteModal from "../notification/DeleteModal";
import { useState } from "react";
import { dateFormate } from "../../../lib/helpers";
import { AiOutlineLink } from "react-icons/ai";
import axios from "../../../axios";
import { SuccessToast } from "../../global/Toaster";
import { processError } from "../../../lib/utils";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import ModalShell from "../../global/ModalShell";
import { FaFilePdf } from "react-icons/fa";
export default function UploadDocList({documentList,getDocumentList,pagination,setPageNo}) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedText, setSelectedText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
   
    const openModal = (text) => {
      setSelectedText(text);
      setIsModalOpen(true);
    };
  
    const closeModal = () => {
      setSelectedText("");
      setIsModalOpen(false);
    };
    const handleDelete = async () => {
      setIsLoading(true)
        try {
        const response = await axios.delete(`/admin/deleteDoc/${selectedDocument?._id}`);
        if (response.status === 201 ) {
          SuccessToast("Document deleted successfully");
          setIsOpen(false);
          setSelectedDocument(null);
          getDocumentList();
        }
      } catch (error) {
        processError(error);
      }finally{
        setIsLoading(false)
        }
    };
  return (
    <div>
      <div className="mb-4 flex items-center">
        <p className="section-title">
          <span className="h-5 w-1.5 rounded-full bg-brand-600" />
          Documents
        </p>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          {/* Header */}
          <div className="grid grid-cols-5 gap-3 rounded-xl bg-ink-50 px-4 py-3">
            <div className="th">Document Title</div>
            <div className="th">Category</div>
            <div className="th">Date Modified</div>
            <div className="th">Files</div>
            <div className="th">Action</div>
          </div>
          {/* Rows */}
          {documentList?.map((doc,idx)=>(
            <div key={idx} className="grid grid-cols-5 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 last:border-0 hover:bg-ink-50/70">
              <div className="truncate font-medium text-ink-900" title={doc.title}>{doc.title}</div>
              <div className="truncate">{doc.type}</div>
              <div>{dateFormate(doc.updatedAt)}</div>
              <div className="min-w-0">
                {doc.lawLink ? (
                  <a href={doc.lawLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-brand-600 hover:underline">
                    <FaFilePdf className="text-red-500" /> View / Download File
                  </a>
                ) : doc.formLink ? (
                  <a href={doc.formLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-brand-600 hover:underline">
                    <AiOutlineLink className="text-base" /> Open Link
                  </a>
                ) : doc.text ? (
                  <button type="button" onClick={() => openModal(doc.text)} className="max-w-full truncate text-left text-ink-700 hover:underline">
                    {doc.text?.length > 20 ? doc.text.slice(0, 20) + "..." : doc.text}
                  </button>
                ) : (
                  <span className="text-red-500">No Document</span>
                )}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => {setSelectedDocument(doc); setIsOpen(true)}}
                  className="text-sm font-medium text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {(!documentList || documentList.length === 0) && <EmptyState message="No documents uploaded yet." />}
        </div>
      </div>
      <DeleteModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onDelete={()=>handleDelete()}
        loading={isLoading}
        title="Delete Document"
        description={`Are you sure you want to delete "${selectedDocument?.title || "this document"}"${selectedDocument?.type ? ` (${selectedDocument.type})` : ""}? This action cannot be undone.`}
      />
      <ModalShell isOpen={isModalOpen} onClose={closeModal} title="Document Text" maxWidth="max-w-lg">
        <div className="max-h-[60vh] overflow-y-auto">
          <p className="whitespace-pre-wrap break-words text-sm text-ink-700">{selectedText}</p>
        </div>
        <div className="mt-5 flex justify-end">
          <button type="button" onClick={closeModal} className="btn-secondary">Close</button>
        </div>
      </ModalShell>
      <div className="mt-4 flex justify-end">
        <Pagination pagnition={pagination} setPageNo={setPageNo}/>
      </div>
    </div>
  );
}
