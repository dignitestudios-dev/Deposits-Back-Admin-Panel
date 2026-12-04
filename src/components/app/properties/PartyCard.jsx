import { useState } from "react";
import { useNavigate } from "react-router";
import { FiDownload, FiExternalLink, FiFileText, FiImage, FiVideo } from "react-icons/fi";
import Avatar from "../../global/Avatar";
import ImageViewer from "../../global/ImageViewer";
import EmptyState from "../../global/EmptyState";

const ICONS = {
  file: { icon: FiFileText, tone: "bg-red-50 text-red-500" },
  video: { icon: FiVideo, tone: "bg-violet-50 text-violet-600" },
  image: { icon: FiImage, tone: "bg-brand-50 text-brand-600" },
};

const FileRow = ({ kind, label, onOpen }) => {
  const { icon: Icon, tone } = ICONS[kind] || ICONS.file;
  return (
    <div className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white px-3 py-2.5">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tone}`}>
        <Icon size={17} />
      </span>
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-700" title={label}>
        {label}
      </span>
      <button
        type="button"
        onClick={onOpen}
        title={kind === "image" ? "View full size" : "Open / download"}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-500 transition hover:bg-ink-100 hover:text-ink-900"
      >
        {kind === "image" ? <FiExternalLink size={16} /> : <FiDownload size={16} />}
      </button>
    </div>
  );
};

// Tenant / landlord card on the property page.
// `tabs`: [{ key, label, sections: [{ title?, kind: "file"|"video"|"image", items: [{ label, url }] }] }]
// `profileLink`: details page of the person. A card with no tabs shows only the empty state.
export default function PartyCard({ role, person, profileLink, tabs = [], emptyMessage = "No documents" }) {
  const navigate = useNavigate();
  const [activeKey, setActiveKey] = useState(tabs[0]?.key);
  const [viewer, setViewer] = useState({ images: [], index: -1 });
  const activeTab = tabs.find((tab) => tab.key === activeKey) || tabs[0];

  const openItem = (kind, items, index) => {
    if (kind === "image") {
      setViewer({ images: items.map((item) => ({ src: item.url, title: item.label })), index });
    } else {
      window.open(items[index].url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="card w-full p-5">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-500">{role}</p>
      <div className="flex items-center gap-3">
        <Avatar src={person?.profilePicture} name={person?.name} className="h-14 w-14" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-semibold text-ink-900" title={person?.name}>{person?.name}</p>
          <p className="text-sm text-ink-500">{role}</p>
        </div>
        {profileLink && (
          <button
            type="button"
            onClick={() => navigate(profileLink)}
            title={`Open ${role.toLowerCase()} profile`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition hover:bg-ink-50"
          >
            <FiExternalLink size={16} />
          </button>
        )}
      </div>

      {tabs.length > 0 ? (
        <>
          <div className="mt-5 flex rounded-full bg-ink-100 p-1">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.key}
                onClick={() => setActiveKey(tab.key)}
                className={`h-9 flex-1 rounded-full px-2 text-sm font-medium transition-all ${
                  activeTab?.key === tab.key ? "bg-white text-ink-900 shadow-card" : "text-ink-500 hover:text-ink-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-4 max-h-[280px] space-y-4 overflow-y-auto pr-1">
            {activeTab?.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="space-y-2">
                {section.title && (
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{section.title}</p>
                )}
                {section.items.length > 0 ? (
                  section.items.map((item, index) => (
                    <FileRow
                      key={index}
                      kind={section.kind}
                      label={item.label}
                      onOpen={() => openItem(section.kind, section.items, index)}
                    />
                  ))
                ) : (
                  <p className="rounded-xl bg-ink-50 py-4 text-center text-sm text-ink-400">Not found</p>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-4 rounded-xl bg-ink-50">
          <EmptyState message={emptyMessage} />
        </div>
      )}
      <ImageViewer images={viewer.images} index={viewer.index} onClose={() => setViewer({ images: [], index: -1 })} />
    </div>
  );
}
