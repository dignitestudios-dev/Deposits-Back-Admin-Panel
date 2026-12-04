import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

// Full-screen image viewer with zoom (wheel, pinch, double click), arrow
// navigation, fullscreen and a counter.
// `images`: [{ src, title? }]. `index`: the image to open, or -1 / null when closed.
export default function ImageViewer({ images, index, onClose }) {
  const open = typeof index === "number" && index >= 0 && images.length > 0;
  return (
    <Lightbox
      open={open}
      close={onClose}
      index={open ? index : 0}
      slides={images.map((image) => ({ src: image.src, title: image.title, alt: image.title || "" }))}
      plugins={[Zoom, Fullscreen, Counter]}
      zoom={{ maxZoomPixelRatio: 4, scrollToZoom: true }}
      carousel={{ finite: images.length <= 1 }}
      controller={{ closeOnBackdropClick: true }}
      render={
        images.length <= 1
          ? { buttonPrev: () => null, buttonNext: () => null }
          : undefined
      }
      styles={{ container: { backgroundColor: "rgba(15, 23, 42, 0.92)" } }}
    />
  );
}
