/* @ds-bundle: {"format":3,"namespace":"ConstructionCEODesignSystem_6d73cf","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Divider","sourcePath":"components/core/Divider.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"AudioPlayerBar","sourcePath":"components/media/AudioPlayerBar.jsx"},{"name":"EpisodeCard","sourcePath":"components/media/EpisodeCard.jsx"},{"name":"PlayButton","sourcePath":"components/media/PlayButton.jsx"},{"name":"Timestamp","sourcePath":"components/media/Timestamp.jsx"},{"name":"Waveform","sourcePath":"components/media/Waveform.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"assets/image-slot.js":"9309434cb09c","components/brand/Logo.jsx":"73177ebf65df","components/core/Avatar.jsx":"892066dcbaec","components/core/Badge.jsx":"92cf4f0c38b3","components/core/Button.jsx":"d6d594cef7ce","components/core/Card.jsx":"8d2702391d29","components/core/Divider.jsx":"e9290778fea8","components/core/IconButton.jsx":"f47a17c4324c","components/core/Tag.jsx":"e02c4c055624","components/forms/Checkbox.jsx":"9e7590851e33","components/forms/Input.jsx":"bc62f4ed65a0","components/forms/Select.jsx":"148d97496e5f","components/forms/Switch.jsx":"44669aa57097","components/media/AudioPlayerBar.jsx":"e4b224b18ea7","components/media/EpisodeCard.jsx":"8ead26dadfad","components/media/PlayButton.jsx":"ff8d7411b836","components/media/Timestamp.jsx":"a21fc6aeb6c1","components/media/Waveform.jsx":"d1b9e57fd0dd","components/navigation/Tabs.jsx":"0c8994612dee","ui_kits/cover-art/Covers.jsx":"9c60ff81076c","ui_kits/episode/Episode.jsx":"299fa83d4ab6","ui_kits/website/Site.jsx":"3d4384a8122a","ui_kits/website/data.js":"6525c11db501"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ConstructionCEODesignSystem_6d73cf = window.ConstructionCEODesignSystem_6d73cf || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/image-slot.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
/* BEGIN USAGE */
/**
 * <image-slot> — user-fillable image placeholder.
 *
 * Drop this into a deck, mockup, or page wherever you want the user to
 * supply an image. You control the slot's shape and size; the user fills it
 * by dragging an image file onto it (or clicking to browse). The dropped
 * image persists across reloads via a .image-slots.state.json sidecar —
 * same read-via-fetch / write-via-window.omelette pattern as
 * design_canvas.jsx, so the filled slot shows on share links, downloaded
 * zips, and PPTX export. Outside the omelette runtime the slot is read-only.
 *
 * The host bridge only allows sidecar writes at the project root, so the
 * HTML that uses this component is assumed to live at the project root too
 * (same constraint as design_canvas.jsx).
 *
 * Attributes:
 *   id           Persistence key. REQUIRED for the drop to survive reload —
 *                every slot on the page needs a distinct id.
 *   shape        'rect' | 'rounded' | 'circle' | 'pill'   (default 'rounded')
 *                'circle' applies 50% border-radius; on a non-square slot
 *                that's an ellipse — set equal width and height for a true
 *                circle.
 *   radius       Corner radius in px for 'rounded'.       (default 12)
 *   mask         Any CSS clip-path value. Overrides `shape` — use this for
 *                hexagons, blobs, arbitrary polygons.
 *   fit          object-fit: cover | contain | fill.       (default 'cover')
 *                With cover (the default) double-clicking the filled slot
 *                enters a reframe mode: the whole image spills past the mask
 *                (translucent outside, opaque inside), drag to reposition,
 *                corner-drag to scale. The crop persists alongside the image
 *                in the sidecar. contain/fill stay static.
 *   position     object-position for fit=contain|fill.     (default '50% 50%')
 *   placeholder  Empty-state caption.                      (default 'Drop an image')
 *   src          Optional initial/fallback image URL. A user drop overrides
 *                it; clearing the drop reveals src again.
 *
 * Size and layout come from ordinary CSS on the element — width/height
 * inline or from a parent grid — so it composes with any layout.
 *
 * Usage:
 *   <image-slot id="hero"   style="width:800px;height:450px" shape="rounded" radius="20"
 *               placeholder="Drop a hero image"></image-slot>
 *   <image-slot id="avatar" style="width:120px;height:120px" shape="circle"></image-slot>
 *   <image-slot id="kite"   style="width:300px;height:300px"
 *               mask="polygon(50% 0, 100% 50%, 50% 100%, 0 50%)"></image-slot>
 */
/* END USAGE */

(() => {
  const STATE_FILE = '.image-slots.state.json';
  // 2× a ~600px slot in a 1920-wide deck — retina-sharp without making the
  // sidecar enormous. A 1200px WebP at q=0.85 is ~150-300KB.
  const MAX_DIM = 1200;
  // Raster formats only. SVG is excluded (can carry script; createImageBitmap
  // on SVG blobs is inconsistent). GIF is excluded because the canvas
  // re-encode keeps only the first frame, so an animated GIF would silently
  // go still — better to reject than surprise.
  const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

  // ── Shared sidecar store ────────────────────────────────────────────────
  // One fetch + immediate write-on-change for every <image-slot> on the
  // page. Reads via fetch() so viewing works anywhere the HTML and sidecar
  // are served together; writes go through window.omelette.writeFile, which
  // the host allowlists to *.state.json basenames only.
  const subs = new Set();
  let slots = {};
  // ids explicitly cleared before the sidecar fetch resolved — otherwise
  // the merge below can't tell "never set" from "just deleted" and would
  // resurrect the sidecar's stale value.
  const tombstones = new Set();
  let loaded = false;
  let loadP = null;
  function load() {
    if (loadP) return loadP;
    loadP = fetch(STATE_FILE).then(r => r.ok ? r.json() : null).then(j => {
      // Merge: sidecar loses to any in-memory change that raced ahead of
      // the fetch (drop or clear) so neither is clobbered by hydration.
      if (j && typeof j === 'object') {
        const merged = Object.assign({}, j, slots);
        // A framing-only write that raced ahead of hydration must not
        // drop a user image that's only on disk — inherit u from the
        // sidecar for any in-memory entry that lacks one.
        for (const k in slots) {
          if (merged[k] && !merged[k].u && j[k]) {
            merged[k].u = typeof j[k] === 'string' ? j[k] : j[k].u;
          }
        }
        for (const id of tombstones) delete merged[id];
        slots = merged;
      }
      tombstones.clear();
    }).catch(() => {}).then(() => {
      loaded = true;
      subs.forEach(fn => fn());
    });
    return loadP;
  }

  // Serialize writes so two near-simultaneous drops on different slots
  // can't reorder at the backend and leave the sidecar with only the
  // first. A save requested mid-flight just marks dirty and re-fires on
  // completion with the then-current slots.
  let saving = false;
  let saveDirty = false;
  function save() {
    if (saving) {
      saveDirty = true;
      return;
    }
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    saving = true;
    Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {}).then(() => {
      saving = false;
      if (saveDirty) {
        saveDirty = false;
        save();
      }
    });
  }
  const S_MAX = 5;
  const clampS = s => Math.max(1, Math.min(S_MAX, s));

  // Normalize a stored slot value. Pre-reframe sidecars stored a bare
  // data-URL string; newer ones store {u, s, x, y}. Either shape is valid.
  function getSlot(id) {
    const v = slots[id];
    if (!v) return null;
    return typeof v === 'string' ? {
      u: v,
      s: 1,
      x: 0,
      y: 0
    } : v;
  }
  function setSlot(id, val) {
    if (!id) return;
    if (val) {
      slots[id] = val;
      tombstones.delete(id);
    } else {
      delete slots[id];
      if (!loaded) tombstones.add(id);
    }
    subs.forEach(fn => fn());
    // A drop is rare + high-value — write immediately so nav-away can't lose
    // it. Gate on the initial read so we don't overwrite a sidecar we haven't
    // merged yet; the merge in load() keeps this change once the read lands.
    if (loaded) save();else load().then(save);
  }

  // ── Image downscale ─────────────────────────────────────────────────────
  // Encode through a canvas so the sidecar carries resized bytes, not the
  // raw upload. Longest side is capped at 2× the slot's rendered width
  // (retina) and at MAX_DIM. WebP keeps alpha and is ~10× smaller than PNG
  // for photos, so there's no need for per-image format picking.
  async function toDataUrl(file, targetW) {
    const bitmap = await createImageBitmap(file);
    try {
      const cap = Math.min(MAX_DIM, Math.max(1, Math.round(targetW * 2)) || MAX_DIM);
      const scale = Math.min(1, cap / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
      return canvas.toDataURL('image/webp', 0.85);
    } finally {
      bitmap.close && bitmap.close();
    }
  }

  // ── Custom element ──────────────────────────────────────────────────────
  const stylesheet = ':host{display:inline-block;position:relative;vertical-align:top;' + '  font:13px/1.3 system-ui,-apple-system,sans-serif;color:rgba(0,0,0,.55);width:240px;height:160px}' + '.frame{position:absolute;inset:0;overflow:hidden;background:rgba(0,0,0,.04)}' +
  // .frame img (clipped) and .spill (unclipped ghost + handles) share the
  // same left/top/width/height in frame-%, computed by _applyView(), so the
  // inside-mask crop and the outside-mask spill stay pixel-aligned.
  '.frame img{position:absolute;max-width:none;transform:translate(-50%,-50%);' + '  -webkit-user-drag:none;user-select:none;touch-action:none}' +
  // Reframe mode (double-click): the full image spills past the mask. The
  // spill layer is sized to the IMAGE bounds so its corners are where the
  // resize handles belong. The ghost <img> inside is translucent; the real
  // clipped <img> underneath shows the opaque in-mask crop.
  '.spill{position:absolute;transform:translate(-50%,-50%);display:none;z-index:1;' + '  cursor:grab;touch-action:none}' + ':host([data-panning]) .spill{cursor:grabbing}' + '.spill .ghost{position:absolute;inset:0;width:100%;height:100%;opacity:.35;' + '  pointer-events:none;-webkit-user-drag:none;user-select:none;' + '  box-shadow:0 0 0 1px rgba(0,0,0,.2),0 12px 32px rgba(0,0,0,.2)}' + '.spill .handle{position:absolute;width:12px;height:12px;border-radius:50%;' + '  background:#fff;box-shadow:0 0 0 1.5px #c96442,0 1px 3px rgba(0,0,0,.3);' + '  transform:translate(-50%,-50%)}' + '.spill .handle[data-c=nw]{left:0;top:0;cursor:nwse-resize}' + '.spill .handle[data-c=ne]{left:100%;top:0;cursor:nesw-resize}' + '.spill .handle[data-c=sw]{left:0;top:100%;cursor:nesw-resize}' + '.spill .handle[data-c=se]{left:100%;top:100%;cursor:nwse-resize}' + ':host([data-reframe]){z-index:10}' + ':host([data-reframe]) .spill{display:block}' + ':host([data-reframe]) .frame{box-shadow:0 0 0 2px #c96442}' + '.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  cursor:pointer;user-select:none}' + '.empty svg{opacity:.45}' + '.empty .cap{max-width:90%;font-weight:500;letter-spacing:.01em}' + '.empty .sub{font-size:11px}' + '.empty .sub u{text-underline-offset:2px;text-decoration-color:rgba(0,0,0,.25)}' + '.empty:hover .sub u{color:rgba(0,0,0,.75);text-decoration-color:currentColor}' + ':host([data-over]) .frame{outline:2px solid #c96442;outline-offset:-2px;' + '  background:rgba(201,100,66,.10)}' + '.ring{position:absolute;inset:0;pointer-events:none;border:1.5px dashed rgba(0,0,0,.25);' + '  transition:border-color .12s}' + ':host([data-over]) .ring{border-color:#c96442}' + ':host([data-filled]) .ring{display:none}' +
  // Controls sit BELOW the mask (top:100%), absolutely positioned so the
  // author-declared slot height is unaffected. The gap is padding, not a
  // top offset, so the hover target stays contiguous with the frame.
  '.ctl{position:absolute;top:100%;left:50%;transform:translateX(-50%);padding-top:8px;' + '  display:flex;gap:6px;opacity:0;pointer-events:none;transition:opacity .12s;z-index:2;' + '  white-space:nowrap}' + ':host([data-filled][data-editable]:hover) .ctl,:host([data-reframe]) .ctl' + '  {opacity:1;pointer-events:auto}' + '.ctl button{appearance:none;border:0;border-radius:6px;padding:5px 10px;cursor:pointer;' + '  background:rgba(0,0,0,.65);color:#fff;font:11px/1 system-ui,-apple-system,sans-serif;' + '  backdrop-filter:blur(6px)}' + '.ctl button:hover{background:rgba(0,0,0,.8)}' + '.err{position:absolute;left:8px;bottom:8px;right:8px;color:#b3261e;font-size:11px;' + '  background:rgba(255,255,255,.85);padding:4px 6px;border-radius:5px;pointer-events:none}';
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>' + '<path d="m21 15-5-5L5 21"/></svg>';
  class ImageSlot extends HTMLElement {
    static get observedAttributes() {
      return ['shape', 'radius', 'mask', 'fit', 'position', 'placeholder', 'src', 'id'];
    }
    constructor() {
      super();
      const root = this.attachShadow({
        mode: 'open'
      });
      // .spill and .ctl sit OUTSIDE .frame so overflow:hidden + border-radius
      // on the frame (circle, pill, rounded) can't clip them.
      root.innerHTML = '<style>' + stylesheet + '</style>' + '<div class="frame" part="frame">' + '  <img part="image" alt="" draggable="false" style="display:none">' + '  <div class="empty" part="empty">' + icon + '    <div class="cap"></div>' + '    <div class="sub">or <u>browse files</u></div></div>' + '  <div class="ring" part="ring"></div>' + '</div>' + '<div class="spill">' + '  <img class="ghost" alt="" draggable="false">' + '  <div class="handle" data-c="nw"></div><div class="handle" data-c="ne"></div>' + '  <div class="handle" data-c="sw"></div><div class="handle" data-c="se"></div>' + '</div>' + '<div class="ctl"><button data-act="replace" title="Replace image">Replace</button>' + '  <button data-act="clear" title="Remove image">Remove</button></div>' + '<input type="file" accept="' + ACCEPT.join(',') + '" hidden>';
      this._frame = root.querySelector('.frame');
      this._ring = root.querySelector('.ring');
      this._img = root.querySelector('.frame img');
      this._empty = root.querySelector('.empty');
      this._cap = root.querySelector('.cap');
      this._sub = root.querySelector('.sub');
      this._spill = root.querySelector('.spill');
      this._ghost = root.querySelector('.ghost');
      this._err = null;
      this._input = root.querySelector('input');
      this._depth = 0;
      this._gen = 0;
      this._view = {
        s: 1,
        x: 0,
        y: 0
      };
      this._subFn = () => this._render();
      // Shadow-DOM listeners live with the shadow DOM — bound once here so
      // disconnect/reconnect (e.g. React remount) doesn't stack handlers.
      this._empty.addEventListener('click', () => this._input.click());
      root.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (act === 'replace') {
          this._exitReframe(true);
          this._input.click();
        }
        if (act === 'clear') {
          this._exitReframe(false);
          this._gen++;
          this._local = null;
          if (this.id) setSlot(this.id, null);else this._render();
        }
      });
      this._input.addEventListener('change', () => {
        const f = this._input.files && this._input.files[0];
        if (f) this._ingest(f);
        this._input.value = '';
      });
      // naturalWidth/Height aren't known until load — re-apply so the cover
      // baseline is computed from real dimensions, not the 100%×100% fallback.
      this._img.addEventListener('load', () => this._applyView());
      // Gated on editable + fit=cover so share links and contain/fill slots
      // stay static.
      this.addEventListener('dblclick', e => {
        if (!this.hasAttribute('data-editable') || !this._reframes()) return;
        e.preventDefault();
        if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
      });
      // Pan + resize both originate on the spill layer. A handle pointerdown
      // drives an aspect-locked resize anchored at the opposite corner; any
      // other pointerdown on the spill pans. Offsets are frame-% so a
      // reframed slot survives responsive resize / PPTX export.
      this._spill.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        e.stopPropagation();
        this._spill.setPointerCapture(e.pointerId);
        const rect = this.getBoundingClientRect();
        const fw = rect.width || 1,
          fh = rect.height || 1;
        const corner = e.target.getAttribute && e.target.getAttribute('data-c');
        let move;
        if (corner) {
          // Resize about the OPPOSITE corner. Viewport-px throughout (rect
          // fw/fh, not clientWidth) so the math survives a transform:scale()
          // ancestor — deck_stage renders slides scaled-to-fit.
          const iw = this._img.naturalWidth || 1,
            ih = this._img.naturalHeight || 1;
          const base = Math.max(fw / iw, fh / ih);
          const sx = corner.includes('e') ? 1 : -1;
          const sy = corner.includes('s') ? 1 : -1;
          const s0 = this._view.s;
          const w0 = iw * base * s0,
            h0 = ih * base * s0;
          const cx0 = (50 + this._view.x) / 100 * fw;
          const cy0 = (50 + this._view.y) / 100 * fh;
          const ox = cx0 - sx * w0 / 2,
            oy = cy0 - sy * h0 / 2;
          const diag0 = Math.hypot(w0, h0);
          const ux = sx * w0 / diag0,
            uy = sy * h0 / diag0;
          move = ev => {
            const proj = (ev.clientX - rect.left - ox) * ux + (ev.clientY - rect.top - oy) * uy;
            const s = clampS(s0 * proj / diag0);
            const d = diag0 * s / s0;
            this._view.s = s;
            this._view.x = (ox + ux * d / 2) / fw * 100 - 50;
            this._view.y = (oy + uy * d / 2) / fh * 100 - 50;
            this._clampView();
            this._applyView();
          };
        } else {
          this.setAttribute('data-panning', '');
          const start = {
            px: e.clientX,
            py: e.clientY,
            x: this._view.x,
            y: this._view.y
          };
          move = ev => {
            this._view.x = start.x + (ev.clientX - start.px) / fw * 100;
            this._view.y = start.y + (ev.clientY - start.py) / fh * 100;
            this._clampView();
            this._applyView();
          };
        }
        const up = () => {
          try {
            this._spill.releasePointerCapture(e.pointerId);
          } catch {}
          this._spill.removeEventListener('pointermove', move);
          this._spill.removeEventListener('pointerup', up);
          this._spill.removeEventListener('pointercancel', up);
          this.removeAttribute('data-panning');
          this._dragUp = null;
        };
        // Stashed so _exitReframe (Escape / outside-click mid-drag) can
        // tear the capture + listeners down synchronously.
        this._dragUp = up;
        this._spill.addEventListener('pointermove', move);
        this._spill.addEventListener('pointerup', up);
        this._spill.addEventListener('pointercancel', up);
      });
      // Wheel zoom stays available inside reframe mode as a trackpad nicety —
      // zooms toward the cursor (offset' = cursor·(1-k) + offset·k).
      this.addEventListener('wheel', e => {
        if (!this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        const r = this.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width * 100 - 50;
        const cy = (e.clientY - r.top) / r.height * 100 - 50;
        const prev = this._view.s;
        const next = clampS(prev * Math.pow(1.0015, -e.deltaY));
        if (next === prev) return;
        const k = next / prev;
        this._view.s = next;
        this._view.x = cx * (1 - k) + this._view.x * k;
        this._view.y = cy * (1 - k) + this._view.y * k;
        this._clampView();
        this._applyView();
      }, {
        passive: false
      });
    }
    connectedCallback() {
      // Warn once per page — an id-less slot works for the session but
      // cannot persist, and two id-less slots would share nothing.
      if (!this.id && !ImageSlot._warned) {
        ImageSlot._warned = true;
        console.warn('<image-slot> without an id will not persist its dropped image.');
      }
      this.addEventListener('dragenter', this);
      this.addEventListener('dragover', this);
      this.addEventListener('dragleave', this);
      this.addEventListener('drop', this);
      subs.add(this._subFn);
      // width%/height% in _applyView encode the frame aspect at call time —
      // a host resize (responsive grid, pane divider) would stretch the
      // image until the next _render. Re-render on size change: _render()
      // re-seeds _view from stored before clamp/apply, so a shrink→grow
      // cycle round-trips instead of ratcheting x/y toward the narrower
      // frame's clamp range.
      this._ro = new ResizeObserver(() => this._render());
      this._ro.observe(this);
      load();
      this._render();
    }
    disconnectedCallback() {
      subs.delete(this._subFn);
      this.removeEventListener('dragenter', this);
      this.removeEventListener('dragover', this);
      this.removeEventListener('dragleave', this);
      this.removeEventListener('drop', this);
      if (this._ro) {
        this._ro.disconnect();
        this._ro = null;
      }
      this._exitReframe(false);
    }
    _enterReframe() {
      if (this.hasAttribute('data-reframe')) return;
      this.setAttribute('data-reframe', '');
      this._applyView();
      // Close on click outside (the spill handler stopPropagation()s so
      // in-image drags don't reach this) and on Escape. Listeners are held
      // on the instance so _exitReframe / disconnectedCallback can detach
      // exactly what was attached.
      this._outside = e => {
        if (e.composedPath && e.composedPath().includes(this)) return;
        this._exitReframe(true);
      };
      this._esc = e => {
        if (e.key === 'Escape') this._exitReframe(true);
      };
      document.addEventListener('pointerdown', this._outside, true);
      document.addEventListener('keydown', this._esc, true);
    }
    _exitReframe(commit) {
      if (!this.hasAttribute('data-reframe')) return;
      if (this._dragUp) this._dragUp();
      this.removeAttribute('data-reframe');
      this.removeAttribute('data-panning');
      if (this._outside) document.removeEventListener('pointerdown', this._outside, true);
      if (this._esc) document.removeEventListener('keydown', this._esc, true);
      this._outside = this._esc = null;
      if (commit) this._commitView();
    }
    attributeChangedCallback() {
      if (this.shadowRoot) this._render();
    }

    // handleEvent — one listener object for all four drag events keeps the
    // add/remove symmetric and the depth counter correct.
    handleEvent(e) {
      if (e.type === 'dragenter' || e.type === 'dragover') {
        // Without preventDefault the browser never fires 'drop'.
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
        if (e.type === 'dragenter') this._depth++;
        this.setAttribute('data-over', '');
      } else if (e.type === 'dragleave') {
        // dragenter/leave fire for every descendant crossing — count depth
        // so hovering the icon inside the empty state doesn't flicker.
        if (--this._depth <= 0) {
          this._depth = 0;
          this.removeAttribute('data-over');
        }
      } else if (e.type === 'drop') {
        e.preventDefault();
        e.stopPropagation();
        this._depth = 0;
        this.removeAttribute('data-over');
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) this._ingest(f);
      }
    }
    async _ingest(file) {
      this._setError(null);
      if (!file || ACCEPT.indexOf(file.type) < 0) {
        this._setError('Drop a PNG, JPEG, WebP, or AVIF image.');
        return;
      }
      // toDataUrl can take hundreds of ms on a large photo. A Clear or a
      // newer drop during that window would be clobbered when this await
      // resumes — bump + capture a generation so stale encodes bail.
      const gen = ++this._gen;
      try {
        const w = this.clientWidth || this.offsetWidth || MAX_DIM;
        const url = await toDataUrl(file, w);
        if (gen !== this._gen) return;
        // Only exit reframe once the new image is in hand — a rejected type
        // or decode failure leaves the in-progress crop untouched.
        this._exitReframe(false);
        const val = {
          u: url,
          s: 1,
          x: 0,
          y: 0
        };
        setSlot(this.id || '', val);
        // Keep a session-local copy for id-less slots so the drop still
        // shows, even though it cannot persist.
        if (!this.id) {
          this._local = val;
          this._render();
        }
      } catch (err) {
        if (gen !== this._gen) return;
        this._setError('Could not read that image.');
        console.warn('<image-slot> ingest failed:', err);
      }
    }
    _setError(msg) {
      if (this._err) {
        this._err.remove();
        this._err = null;
      }
      if (!msg) return;
      const d = document.createElement('div');
      d.className = 'err';
      d.textContent = msg;
      this.shadowRoot.appendChild(d);
      this._err = d;
      setTimeout(() => {
        if (this._err === d) {
          d.remove();
          this._err = null;
        }
      }, 3000);
    }

    // Reframing (pan/resize) is only meaningful for fit=cover — contain/fill
    // keep the old object-fit path and double-click is a no-op.
    _reframes() {
      return this.hasAttribute('data-filled') && (this.getAttribute('fit') || 'cover') === 'cover';
    }

    // Cover-baseline geometry, shared by clamp/apply/resize. Null until the
    // img has loaded (naturalWidth is 0 before that) or when the slot has no
    // layout box — ResizeObserver fires with a 0×0 rect under display:none,
    // and clamping against a degenerate 1×1 frame would silently pull the
    // stored pan toward zero.
    _geom() {
      const iw = this._img.naturalWidth,
        ih = this._img.naturalHeight;
      const fw = this.clientWidth,
        fh = this.clientHeight;
      if (!iw || !ih || !fw || !fh) return null;
      return {
        iw,
        ih,
        fw,
        fh,
        base: Math.max(fw / iw, fh / ih)
      };
    }
    _clampView() {
      // Pan range on each axis is half the overflow past the frame edge.
      const g = this._geom();
      if (!g) return;
      const mx = Math.max(0, (g.iw * g.base * this._view.s / g.fw - 1) * 50);
      const my = Math.max(0, (g.ih * g.base * this._view.s / g.fh - 1) * 50);
      this._view.x = Math.max(-mx, Math.min(mx, this._view.x));
      this._view.y = Math.max(-my, Math.min(my, this._view.y));
    }
    _applyView() {
      const g = this._geom();
      const fit = this.getAttribute('fit') || 'cover';
      if (fit !== 'cover' || !g) {
        // Non-cover, or dimensions not known yet (before img load).
        this._img.style.width = '100%';
        this._img.style.height = '100%';
        this._img.style.left = '50%';
        this._img.style.top = '50%';
        this._img.style.objectFit = fit;
        this._img.style.objectPosition = this.getAttribute('position') || '50% 50%';
        return;
      }
      // Cover baseline: img fills the frame on its tighter axis at s=1, so
      // pan works immediately on the overflowing axis without zooming first.
      // Width/height and left/top are all frame-% — depends only on the
      // frame aspect ratio, so a responsive resize keeps the same crop. The
      // spill layer mirrors the same box so its corners = image corners.
      const k = g.base * this._view.s;
      const w = g.iw * k / g.fw * 100 + '%';
      const h = g.ih * k / g.fh * 100 + '%';
      const l = 50 + this._view.x + '%';
      const t = 50 + this._view.y + '%';
      this._img.style.width = w;
      this._img.style.height = h;
      this._img.style.left = l;
      this._img.style.top = t;
      this._img.style.objectFit = '';
      this._spill.style.width = w;
      this._spill.style.height = h;
      this._spill.style.left = l;
      this._spill.style.top = t;
    }
    _commitView() {
      const v = {
        s: this._view.s,
        x: this._view.x,
        y: this._view.y
      };
      if (this._userUrl) v.u = this._userUrl;
      // Framing-only (no u) persists too so an author-src slot remembers its
      // crop; clearing the sidecar still falls through to src=.
      if (this.id) setSlot(this.id, v);else {
        this._local = v;
      }
    }
    _render() {
      // Shape / mask. Presets use border-radius so the dashed ring can
      // follow the rounded outline; clip-path is only applied for an
      // explicit `mask` (the ring is hidden there since a rectangle
      // dashed border chopped by an arbitrary polygon looks broken).
      const mask = this.getAttribute('mask');
      const shape = (this.getAttribute('shape') || 'rounded').toLowerCase();
      let radius = '';
      if (shape === 'circle') radius = '50%';else if (shape === 'pill') radius = '9999px';else if (shape === 'rounded') {
        const n = parseFloat(this.getAttribute('radius'));
        radius = (Number.isFinite(n) ? n : 12) + 'px';
      }
      this._frame.style.borderRadius = mask ? '' : radius;
      this._frame.style.clipPath = mask || '';
      this._ring.style.borderRadius = mask ? '' : radius;
      this._ring.style.display = mask ? 'none' : '';

      // Controls and reframe entry gate on this so share links stay read-only.
      const editable = !!(window.omelette && window.omelette.writeFile);
      this.toggleAttribute('data-editable', editable);
      this._sub.style.display = editable ? '' : 'none';

      // Content. The sidecar is also writable by the agent's write_file
      // tool, so its value isn't guaranteed canvas-originated — only accept
      // data:image/ URLs from it. The `src` attribute is author-controlled
      // (Claude wrote it into the HTML) so it passes through unchanged.
      let stored = this.id ? getSlot(this.id) : this._local;
      if (stored && stored.u && !/^data:image\//i.test(stored.u)) stored = null;
      const srcAttr = this.getAttribute('src') || '';
      this._userUrl = stored && stored.u || null;
      const url = this._userUrl || srcAttr;
      // Don't clobber an in-flight reframe with a store-triggered re-render.
      if (!this.hasAttribute('data-reframe')) {
        this._view = {
          s: stored && Number.isFinite(stored.s) ? clampS(stored.s) : 1,
          x: stored && Number.isFinite(stored.x) ? stored.x : 0,
          y: stored && Number.isFinite(stored.y) ? stored.y : 0
        };
      }
      this._cap.textContent = this.getAttribute('placeholder') || 'Drop an image';
      // Toggle via style.display — the [hidden] attribute alone loses to
      // the display:flex / display:block rules in the stylesheet above.
      if (url) {
        if (this._img.getAttribute('src') !== url) {
          this._img.src = url;
          this._ghost.src = url;
        }
        this._img.style.display = 'block';
        this._empty.style.display = 'none';
        this.setAttribute('data-filled', '');
        this._clampView();
        this._applyView();
      } else {
        this._img.style.display = 'none';
        this._img.removeAttribute('src');
        this._ghost.removeAttribute('src');
        this._empty.style.display = 'flex';
        this.removeAttribute('data-filled');
      }
    }
  }
  if (!customElements.get('image-slot')) {
    customElements.define('image-slot', ImageSlot);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/image-slot.js", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Construction CEO — Logo
 * The brand mark, rendered live so it stays crisp wherever the display
 * font loads. Variants: `monogram` (the 2×2 CCEO grid tile), `wordmark`
 * ("CONSTRUCTION CEO." with ochre period), or `lockup` (both).
 * `tone="dark"` flips the wordmark to paper for ink surfaces.
 */
function Logo({
  variant = 'lockup',
  // 'lockup' | 'monogram' | 'wordmark'
  size = 40,
  // monogram tile size in px (wordmark scales from it)
  tone = 'auto',
  // 'auto' | 'light' | 'dark'
  style,
  ...rest
}) {
  const onDark = tone === 'dark';
  const word = onDark ? 'var(--paper-50)' : 'var(--ink-900)';
  const Mono = /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      background: 'var(--ink-900)',
      borderRadius: 'var(--radius-sm)',
      flex: `0 0 ${size}px`,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: size * 0.52,
      letterSpacing: '-0.07em',
      lineHeight: 1,
      display: 'inline-flex',
      marginBottom: size * 0.08
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--paper-50)'
    }
  }, "C"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "C")), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: size * 0.2,
      right: size * 0.2,
      bottom: size * 0.16,
      height: Math.max(2, size * 0.05),
      background: 'var(--accent)'
    }
  }));
  if (variant === 'monogram') {
    return /*#__PURE__*/React.createElement("span", _extends({
      role: "img",
      "aria-label": "Construction CEO",
      style: {
        display: 'inline-flex',
        ...style
      }
    }, rest), Mono);
  }
  const Word = /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: size * 0.6,
      lineHeight: 1,
      letterSpacing: '-0.025em',
      color: word,
      whiteSpace: 'nowrap'
    }
  }, "CONSTRUCTION\xA0CEO", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "."));
  if (variant === 'wordmark') {
    return /*#__PURE__*/React.createElement("span", _extends({
      role: "img",
      "aria-label": "Construction CEO",
      style: {
        display: 'inline-flex',
        ...style
      }
    }, rest), Word);
  }

  // lockup — monogram + stacked tagline/wordmark
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": "Construction CEO",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: size * 0.34,
      ...style
    }
  }, rest), Mono, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: Math.max(2, size * 0.05)
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: Math.max(9, size * 0.2),
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: onDark ? 'var(--concrete-300)' : 'var(--steel-500)'
    }
  }, "The podcast for industry leaders"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: size * 0.42,
      lineHeight: 1,
      letterSpacing: '-0.025em',
      color: word,
      whiteSpace: 'nowrap'
    }
  }, "CONSTRUCTION\xA0CEO", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "."))));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Construction CEO — Avatar
 * Guest/host portrait. `shape="square"` (editorial, default), `rounded`,
 * or `circle`. `duotone` applies the brand ink/ochre treatment. Falls
 * back to initials on an ink tile.
 */
function Avatar({
  src,
  name = '',
  size = 48,
  shape = 'square',
  round = false,
  // legacy alias → circle
  duotone = false,
  style = {},
  ...rest
}) {
  const initials = name.split(' ').map(p => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  const effShape = round ? 'circle' : shape;
  const radius = effShape === 'circle' ? '50%' : effShape === 'rounded' ? 'var(--radius-md)' : 'var(--radius-sm)';
  return /*#__PURE__*/React.createElement("div", _extends({
    title: name || undefined,
    style: {
      position: 'relative',
      width: size,
      height: size,
      flex: `0 0 ${size}px`,
      borderRadius: radius,
      overflow: 'hidden',
      background: 'var(--ink-700)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: duotone ? 'grayscale(1) contrast(1.05) brightness(0.95)' : 'none'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: Math.max(11, size * 0.36),
      letterSpacing: '-0.02em',
      color: 'var(--paper-50)'
    }
  }, initials), duotone && src ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(160deg, rgba(225,175,34,0.28), rgba(22,20,15,0.42))',
      mixBlendMode: 'multiply'
    }
  }) : null);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Construction CEO — Badge
 * Small status/label pill. Mono micro-type by default (uppercase,
 * tracked); set `mono={false}` for a sentence-case sans chip. Variants:
 * `soft` (default wash), `solid` (filled), `outline`.
 */
function Badge({
  children,
  tone = 'neutral',
  variant = 'soft',
  mono = true,
  style = {},
  ...rest
}) {
  const palette = {
    accent: {
      fg: 'var(--ochre-700)',
      bg: 'var(--accent-soft)',
      bd: 'var(--accent-border)',
      solidBg: 'var(--accent)',
      solidFg: 'var(--text-on-accent)'
    },
    neutral: {
      fg: 'var(--text-muted)',
      bg: 'var(--surface-sunken)',
      bd: 'var(--border)',
      solidBg: 'var(--ink-800)',
      solidFg: 'var(--paper-50)'
    },
    success: {
      fg: 'var(--green-600)',
      bg: 'var(--success-bg)',
      bd: 'rgba(66,122,92,0.25)',
      solidBg: 'var(--green-500)',
      solidFg: 'var(--white)'
    },
    warning: {
      fg: 'var(--orange-600)',
      bg: 'var(--warning-bg)',
      bd: 'rgba(184,116,58,0.35)',
      solidBg: 'var(--orange-500)',
      solidFg: 'var(--white)'
    },
    info: {
      fg: 'var(--steelblue-600)',
      bg: 'var(--info-bg)',
      bd: 'rgba(78,103,124,0.25)',
      solidBg: 'var(--steelblue-500)',
      solidFg: 'var(--white)'
    },
    danger: {
      fg: 'var(--red-600)',
      bg: 'var(--danger-bg)',
      bd: 'rgba(168,54,46,0.22)',
      solidBg: 'var(--danger)',
      solidFg: 'var(--white)'
    },
    inverse: {
      fg: 'var(--paper-50)',
      bg: 'var(--ink-800)',
      bd: 'var(--border-on-dark)',
      solidBg: 'var(--ink-900)',
      solidFg: 'var(--paper-50)'
    },
    live: {
      fg: 'var(--white)',
      bg: 'var(--red-500)',
      bd: 'transparent',
      solidBg: 'var(--red-500)',
      solidFg: 'var(--white)'
    }
  };
  const p = palette[tone] || palette.neutral;
  let look;
  if (variant === 'solid' || tone === 'live') {
    look = {
      color: p.solidFg,
      background: p.solidBg,
      borderColor: 'transparent'
    };
  } else if (variant === 'outline') {
    look = {
      color: p.fg,
      background: 'transparent',
      borderColor: p.bd
    };
  } else {
    look = {
      color: p.fg,
      background: p.bg,
      borderColor: p.bd
    };
  }
  const typeStyle = mono ? {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-3xs)',
    letterSpacing: 'var(--tracking-label)',
    textTransform: 'uppercase'
  } : {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-2xs)',
    letterSpacing: '0.01em',
    textTransform: 'none'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 22,
      padding: '0 9px',
      fontWeight: 'var(--weight-medium)',
      lineHeight: 1,
      borderRadius: 'var(--radius-xs)',
      border: '1px solid',
      whiteSpace: 'nowrap',
      ...typeStyle,
      ...look,
      ...style
    }
  }, rest), tone === 'live' ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Construction CEO — Button
 * Squared-off, structural button. Primary uses the copper-ochre accent
 * on ink text; secondary is outlined; ghost is text-only; inverse is the
 * light button for dark surfaces. Restrained motion (no scale bounce).
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon = null,
  rightIcon = null,
  iconLeft = null,
  // alias
  iconRight = null,
  // alias
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const lIcon = leftIcon ?? iconLeft;
  const rIcon = rightIcon ?? iconRight;
  const sizes = {
    sm: {
      fontSize: 13,
      padding: '0 12px',
      height: 32,
      gap: 6,
      radius: 'var(--radius-sm)'
    },
    md: {
      fontSize: 14,
      padding: '0 18px',
      height: 40,
      gap: 8,
      radius: 'var(--radius-sm)'
    },
    lg: {
      fontSize: 16,
      padding: '0 24px',
      height: 50,
      gap: 9,
      radius: 'var(--radius-md)'
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: hover ? 'var(--accent-hover)' : 'var(--accent)',
      color: 'var(--text-on-accent)',
      borderColor: 'transparent'
    },
    secondary: {
      background: hover ? 'var(--surface-sunken)' : 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'var(--border-strong)'
    },
    ghost: {
      background: hover ? 'var(--surface-sunken)' : 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'transparent'
    },
    inverse: {
      background: hover ? 'var(--paper-0)' : 'var(--paper-50)',
      color: 'var(--ink-900)',
      borderColor: 'transparent'
    },
    danger: {
      background: hover ? 'var(--red-600)' : 'var(--danger)',
      color: 'var(--white)',
      borderColor: 'transparent'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      width: fullWidth ? '100%' : 'auto',
      fontFamily: 'var(--font-sans)',
      fontSize: s.fontSize,
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '0.01em',
      lineHeight: 1,
      borderRadius: s.radius,
      border: '1px solid transparent',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
      transform: active && !disabled ? 'translateY(1px)' : 'none',
      whiteSpace: 'nowrap',
      userSelect: 'none',
      ...(variants[variant] || variants.primary),
      ...style
    }
  }, rest), lIcon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      marginLeft: -2
    }
  }, lIcon) : null, children, rIcon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      marginRight: -2
    }
  }, rIcon) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Construction CEO — Card
 * Structural surface: tight radius, hairline border, quiet warm shadow.
 * `elevation` sets the resting shadow; `interactive` adds a hover lift.
 * `tone="ink"` flips to a dark panel.
 */
function Card({
  children,
  tone = 'paper',
  padding = 'md',
  pad,
  // alias of padding
  elevation = 'flat',
  interactive = false,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const padKey = pad ?? padding;
  const pads = {
    none: 0,
    sm: 'var(--space-4)',
    md: 'var(--space-6)',
    lg: 'var(--space-8)'
  };
  const tones = {
    paper: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border)',
      color: 'var(--text-body)'
    },
    sunken: {
      background: 'var(--surface-sunken)',
      border: '1px solid var(--border-soft)',
      color: 'var(--text-body)'
    },
    ink: {
      background: 'var(--surface-inverse)',
      border: '1px solid var(--border-on-dark)',
      color: 'var(--text-on-dark)'
    }
  };
  const t = tones[tone] || tones.paper;
  const shadows = {
    flat: 'var(--shadow-xs)',
    raised: 'var(--shadow-sm)',
    floating: 'var(--shadow-md)'
  };
  const restShadow = shadows[elevation] ?? shadows.flat;
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: 'var(--radius-md)',
      padding: pads[padKey] ?? pads.md,
      boxShadow: interactive && hover ? 'var(--shadow-md)' : restShadow,
      transform: interactive && hover ? 'translateY(-2px)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      transition: 'box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
      ...t,
      ...(interactive && hover ? {
        borderColor: 'var(--border-strong)'
      } : {}),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Divider — hairline rule. Optional centered label (mono eyebrow) for section
 * breaks. Vertical orientation available for inline separators.
 */
function Divider({
  orientation = 'horizontal',
  // 'horizontal' | 'vertical'
  label,
  inset = false,
  style,
  ...rest
}) {
  if (orientation === 'vertical') {
    return /*#__PURE__*/React.createElement("span", _extends({
      role: "separator",
      "aria-orientation": "vertical",
      style: {
        display: 'inline-block',
        width: 1,
        alignSelf: 'stretch',
        background: 'var(--border-default)',
        margin: '0 12px',
        ...style
      }
    }, rest));
  }
  if (label) {
    return /*#__PURE__*/React.createElement("div", _extends({
      role: "separator",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'var(--border-default)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'var(--border-default)'
      }
    }));
  }
  return /*#__PURE__*/React.createElement("hr", _extends({
    style: {
      border: 'none',
      height: 1,
      margin: 0,
      background: 'var(--border-default)',
      marginLeft: inset ? 16 : 0,
      marginRight: inset ? 16 : 0,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Divider.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Construction CEO — IconButton
 * Square icon-only control for toolbars, players, and cards.
 * Pass a Lucide (or any) SVG as children.
 */
function IconButton({
  children,
  variant = 'ghost',
  size = 'md',
  label,
  disabled = false,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const sizes = {
    sm: 32,
    md: 38,
    lg: 46
  };
  const dim = sizes[size] || sizes.md;
  const variants = {
    ghost: {
      background: hover ? 'var(--surface-sunken)' : 'transparent',
      color: 'var(--text-body)',
      borderColor: 'transparent'
    },
    secondary: {
      background: hover ? 'var(--surface-sunken)' : 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'var(--border-strong)'
    },
    accent: {
      background: hover ? 'var(--accent-hover)' : 'var(--accent)',
      color: 'var(--text-on-accent)',
      borderColor: 'transparent'
    },
    inverse: {
      background: hover ? 'rgba(255,255,255,0.10)' : 'transparent',
      color: 'var(--text-on-dark)',
      borderColor: 'transparent'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: dim,
      height: dim,
      flex: `0 0 ${dim}px`,
      borderRadius: 'var(--radius-sm)',
      border: '1px solid transparent',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
      ...(variants[variant] || variants.ghost),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Construction CEO — Tag
 * Topic/category chip (e.g. "Preconstruction", "Risk", "Labor").
 * Pill, sentence-case sans, subtle border. Pass `onClick` for filter
 * behaviour; `active` fills ochre; `removable` adds a × that calls
 * `onRemove`.
 */
function Tag({
  children,
  active = false,
  selected = false,
  // alias of active
  removable = false,
  onRemove,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const isActive = active || selected;
  const interactive = !!onClick || removable;
  const resting = {
    color: 'var(--text-body)',
    background: 'transparent',
    borderColor: 'var(--border-strong)'
  };
  const activeStyle = {
    color: 'var(--text-on-accent)',
    background: 'var(--accent)',
    borderColor: 'var(--accent)'
  };
  const hoverStyle = !!onClick && !isActive ? {
    background: 'var(--surface-sunken)',
    borderColor: 'var(--steel-400)'
  } : {};
  return /*#__PURE__*/React.createElement("span", _extends({
    role: onClick ? 'button' : undefined,
    tabIndex: onClick ? 0 : undefined,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 28,
      padding: removable ? '0 8px 0 12px' : '0 12px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-2xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.01em',
      lineHeight: 1,
      borderRadius: 'var(--radius-pill)',
      border: '1px solid',
      cursor: interactive ? 'pointer' : 'default',
      transition: 'background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
      ...(isActive ? activeStyle : resting),
      ...(hover ? hoverStyle : {}),
      ...style
    }
  }, rest), children, removable ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Remove",
    onClick: e => {
      e.stopPropagation();
      onRemove && onRemove();
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 16,
      height: 16,
      padding: 0,
      marginLeft: 1,
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      background: 'transparent',
      color: 'currentColor',
      opacity: 0.6
    },
    onMouseEnter: e => {
      e.currentTarget.style.opacity = 1;
    },
    onMouseLeave: e => {
      e.currentTarget.style.opacity = 0.6;
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "5",
    x2: "19",
    y2: "19"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "19",
    y1: "5",
    x2: "5",
    y2: "19"
  }))) : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Checkbox — squared, ink/ochre check. Controlled via `checked`/`onChange`. */
function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  disabled = false,
  label,
  id,
  style,
  ...rest
}) {
  const reactId = React.useId();
  const cbId = id || reactId;
  const on = checked || indeterminate;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: cbId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({
    id: cbId,
    type: "button",
    role: "checkbox",
    "aria-checked": indeterminate ? 'mixed' : checked,
    disabled: disabled,
    onClick: () => {
      if (!disabled && onChange) onChange(!checked);
    },
    style: {
      width: 20,
      height: 20,
      flex: '0 0 auto',
      padding: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-xs)',
      border: `1.5px solid ${on ? 'var(--ochre-600)' : 'var(--border-strong)'}`,
      background: on ? 'var(--ochre-500)' : 'var(--surface-card)',
      cursor: 'inherit',
      transition: 'background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)'
    }
  }, rest), indeterminate ? /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--ink-900)",
    strokeWidth: "3.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  })) : checked ? /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--ink-900)",
    strokeWidth: "3.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  })) : null), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — single-line text field. Hairline border, ochre focus ring, optional
 * leading icon and label/hint.
 */
function Input({
  label,
  hint,
  error,
  leadingIcon,
  trailingSlot,
  size = 'md',
  // 'sm' | 'md' | 'lg'
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const inputId = id || reactId;
  const dims = {
    sm: {
      h: 36,
      fs: 13
    },
    md: {
      h: 42,
      fs: 14
    },
    lg: {
      h: 50,
      fs: 16
    }
  }[size];
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--ochre-500)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: dims.h,
      padding: '0 12px',
      background: 'var(--surface-card)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus ? 'var(--shadow-focus)' : 'none',
      transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)'
    }
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      color: 'var(--text-muted)'
    }
  }, leadingIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest, {
    style: {
      flex: 1,
      minWidth: 0,
      height: '100%',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: dims.fs,
      color: 'var(--text-primary)'
    }
  })), trailingSlot && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, trailingSlot)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Select — native dropdown styled to match Input. Pass options or children. */
function Select({
  label,
  hint,
  options,
  // [{value,label}] OR use children <option>
  size = 'md',
  id,
  children,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const selId = id || reactId;
  const dims = {
    sm: 36,
    md: 42,
    lg: 50
  }[size];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      fontWeight: 600
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      height: dims,
      padding: '0 36px 0 12px',
      background: 'var(--surface-card)',
      border: `1px solid ${focus ? 'var(--ochre-500)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus ? 'var(--shadow-focus)' : 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: size === 'sm' ? 13 : 14,
      color: 'var(--text-primary)',
      cursor: 'pointer',
      outline: 'none',
      transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)'
    }
  }), options ? options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label)) : children), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-muted)",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      position: 'absolute',
      right: 12,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }))), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Switch — binary toggle. Ochre when on. Controlled via `checked`/`onChange`. */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  style,
  ...rest
}) {
  const reactId = React.useId();
  const swId = id || reactId;
  const W = 40,
    H = 22,
    knob = 16;
  const toggle = () => {
    if (!disabled && onChange) onChange(!checked);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: swId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({
    id: swId,
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: toggle,
    style: {
      width: W,
      height: H,
      padding: 0,
      flex: '0 0 auto',
      borderRadius: 'var(--radius-pill)',
      border: `1px solid ${checked ? 'var(--ochre-600)' : 'var(--border-strong)'}`,
      background: checked ? 'var(--ochre-500)' : 'var(--surface-sunken)',
      position: 'relative',
      cursor: 'inherit',
      transition: 'background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard)'
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: '50%',
      left: checked ? W - knob - 4 : 3,
      width: knob,
      height: knob,
      borderRadius: '50%',
      background: checked ? 'var(--ink-900)' : 'var(--white)',
      boxShadow: 'var(--shadow-sm)',
      transform: 'translateY(-50%)',
      transition: 'left var(--duration-base) var(--ease-out)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/media/PlayButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Construction CEO — PlayButton
 * Circular transport control with built-in play / pause glyph.
 * `variant="solid"` is the ochre hero button; `outline` for inline use;
 * `inverse` on dark. Controlled via `playing`; fires `onToggle`/`onClick`.
 */
function PlayButton({
  playing = false,
  size = 56,
  variant = 'solid',
  label,
  onToggle,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const handle = e => {
    if (onToggle) onToggle(e);
    if (onClick) onClick(e);
  };
  const variants = {
    solid: {
      background: hover ? 'var(--accent-hover)' : 'var(--accent)',
      color: 'var(--ink-950)',
      border: 'none'
    },
    outline: {
      background: hover ? 'var(--surface-sunken)' : 'var(--surface-raised)',
      color: 'var(--ink-900)',
      border: '1.5px solid var(--border-strong)'
    },
    inverse: {
      background: hover ? 'var(--paper-0)' : 'var(--paper-50)',
      color: 'var(--ink-950)',
      border: 'none'
    }
  };
  const glyph = size * 0.4;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label || (playing ? 'Pause' : 'Play'),
    onClick: handle,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      flex: `0 0 ${size}px`,
      borderRadius: '50%',
      cursor: 'pointer',
      boxShadow: variant === 'solid' ? 'var(--shadow-sm)' : 'none',
      transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
      transform: hover ? 'scale(1.03)' : 'scale(1)',
      ...variants[variant],
      ...style
    }
  }, rest), playing ? /*#__PURE__*/React.createElement("svg", {
    width: glyph,
    height: glyph,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "5",
    y: "3",
    width: "5",
    height: "18",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "3",
    width: "5",
    height: "18",
    rx: "1"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: glyph,
    height: glyph,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    style: {
      marginLeft: size * 0.04
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 4.5v15a1 1 0 0 0 1.5.87l12.5-7.5a1 1 0 0 0 0-1.74L7.5 3.63A1 1 0 0 0 6 4.5Z"
  })));
}
Object.assign(__ds_scope, { PlayButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/PlayButton.jsx", error: String((e && e.message) || e) }); }

// components/media/Timestamp.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Construction CEO — Timestamp
 * Mono time value for durations, chapter marks, and transcript cues.
 * Pass `seconds` to auto-format (m:ss or h:mm:ss), or `children` for a
 * literal label. With `onClick` it becomes a clickable ochre cue.
 */
function Timestamp({
  seconds,
  children,
  variant = 'plain',
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const fmt = s => {
    s = Math.max(0, Math.round(s));
    const h = Math.floor(s / 3600);
    const m = Math.floor(s % 3600 / 60);
    const sec = s % 60;
    const pad = n => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
  };
  const label = seconds !== undefined && seconds !== null ? fmt(seconds) : children;
  const base = {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-2xs)',
    fontWeight: 'var(--weight-medium)',
    letterSpacing: '0.02em',
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1
  };
  if (variant === 'chip') {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        ...base,
        display: 'inline-flex',
        alignItems: 'center',
        height: 20,
        padding: '0 7px',
        borderRadius: 'var(--radius-xs)',
        background: 'var(--surface-sunken)',
        border: '1px solid var(--border)',
        color: 'var(--text-muted)',
        ...style
      }
    }, rest), label);
  }
  if (onClick || variant === 'link') {
    return /*#__PURE__*/React.createElement("button", _extends({
      type: "button",
      onClick: onClick,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      style: {
        ...base,
        appearance: 'none',
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        padding: 0,
        color: hover ? 'var(--ochre-600)' : 'var(--ochre-700)',
        ...style
      }
    }, rest), label);
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      color: 'var(--text-muted)',
      ...style
    }
  }, rest), label);
}
Object.assign(__ds_scope, { Timestamp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Timestamp.jsx", error: String((e && e.message) || e) }); }

// components/media/EpisodeCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Construction CEO — EpisodeCard
 * The core content unit: one episode as a horizontal list row (default)
 * or a `layout="feature"` portrait card. Composes Avatar, Badge, Tag,
 * PlayButton and Timestamp.
 */
function EpisodeCard({
  number,
  title,
  guestName,
  guestRole,
  guest,
  // alias of guestName
  role,
  // alias of guestRole
  company,
  photo,
  durationSeconds,
  duration,
  // literal label fallback
  date,
  topics = [],
  isNew = false,
  playing = false,
  layout = 'row',
  onPlay,
  onClick,
  style = {},
  ...rest
}) {
  const gName = guestName ?? guest ?? '';
  const gRole = guestRole ?? [role, company].filter(Boolean).join(', ');
  const dur = durationSeconds != null ? /*#__PURE__*/React.createElement(__ds_scope.Timestamp, {
    seconds: durationSeconds
  }) : duration ? /*#__PURE__*/React.createElement(__ds_scope.Timestamp, null, duration) : null;
  if (layout === 'feature') {
    return /*#__PURE__*/React.createElement("div", _extends({
      onClick: onClick,
      style: {
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        aspectRatio: '16 / 10',
        background: 'var(--ink-800)'
      }
    }, photo ? /*#__PURE__*/React.createElement("img", {
      src: photo,
      alt: gName,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'grayscale(1) contrast(1.05) brightness(0.9)'
      }
    }) : null, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(160deg, rgba(225,175,34,0.22), rgba(22,20,15,0.55))',
        mixBlendMode: 'multiply'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 14,
        left: 14,
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
      tone: "inverse"
    }, number), isNew ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
      tone: "accent"
    }, "New") : null), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 14,
        right: 14
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.PlayButton, {
      playing: playing,
      size: 52,
      onToggle: e => {
        e.stopPropagation();
        onPlay && onPlay();
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 'var(--space-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4)'
      }
    }, /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: 'var(--text-xl)',
        lineHeight: 'var(--leading-snug)',
        letterSpacing: '-0.015em',
        color: 'var(--text-strong)'
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
      src: photo,
      name: gName,
      size: 40
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'var(--text-sm)',
        fontWeight: 'var(--weight-semibold)',
        color: 'var(--text-strong)'
      }
    }, gName), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'var(--text-xs)',
        color: 'var(--text-muted)'
      }
    }, gRole))), topics.length ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6
      }
    }, topics.slice(0, 3).map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
      key: t
    }, t))) : null, dur ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        paddingTop: 'var(--space-2)',
        borderTop: '1px solid var(--border-soft)'
      }
    }, dur, date ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--border-strong)'
      }
    }, "\xB7"), /*#__PURE__*/React.createElement(__ds_scope.Timestamp, null, date)) : null) : null));
  }

  // row layout (default) — self-contained bordered card
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)',
      padding: 'var(--space-4) var(--space-5)',
      background: 'var(--surface-card)',
      border: `1px solid ${hover && onClick ? 'var(--border-strong)' : 'var(--border)'}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: hover && onClick ? 'var(--shadow-sm)' : 'var(--shadow-xs)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.PlayButton, {
    playing: playing,
    variant: "outline",
    size: 44,
    onToggle: e => {
      e.stopPropagation();
      onPlay && onPlay();
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    src: photo,
    name: gName,
    size: 48,
    duotone: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-faint)'
    }
  }, number), isNew ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "accent"
  }, "New") : null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--text-lg)',
      lineHeight: 'var(--leading-snug)',
      letterSpacing: '-0.012em',
      color: 'var(--text-strong)',
      marginBottom: 4,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, gName, gRole ? ` — ${gRole}` : ''), topics.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 10
    }
  }, topics.slice(0, 3).map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: t
  }, t))) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 auto',
      alignSelf: 'flex-start',
      paddingTop: 4
    }
  }, dur));
}
Object.assign(__ds_scope, { EpisodeCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/EpisodeCard.jsx", error: String((e && e.message) || e) }); }

// components/media/Waveform.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Construction CEO — Waveform
 * Audio scrubber rendered as vertical bars. Bars before `progress`
 * (0–1) use `playedColor`; the rest use `trackColor`. Deterministic
 * bar heights so it renders identically every time. Click to seek.
 */
function Waveform({
  progress = 0.32,
  bars = 64,
  height = 48,
  playedColor = 'var(--accent)',
  trackColor = 'var(--concrete-200)',
  onSeek,
  style = {},
  ...rest
}) {
  const heights = React.useMemo(() => {
    const out = [];
    for (let i = 0; i < bars; i++) {
      const v = Math.abs(Math.sin(i * 12.9898) * 43758.5453);
      const frac = v - Math.floor(v);
      const env = 0.45 + 0.55 * Math.sin(i / bars * Math.PI);
      out.push(0.25 + frac * 0.75 * env);
    }
    return out;
  }, [bars]);
  const handleClick = e => {
    if (!onSeek) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onSeek(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: handleClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      height,
      cursor: onSeek ? 'pointer' : 'default',
      ...style
    }
  }, rest), heights.map((h, i) => {
    const played = i / bars <= progress;
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        flex: 1,
        height: `${Math.round(h * 100)}%`,
        minWidth: 2,
        borderRadius: 'var(--radius-xs)',
        background: played ? playedColor : trackColor,
        transition: 'background var(--dur-fast) var(--ease-out)'
      }
    });
  }));
}
Object.assign(__ds_scope, { Waveform });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Waveform.jsx", error: String((e && e.message) || e) }); }

// components/media/AudioPlayerBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AudioPlayerBar — persistent transport. Designed for the bottom of the episode
 * page. Composes PlayButton, Waveform scrubber, and Timestamps.
 */
function AudioPlayerBar({
  title,
  guest,
  cover,
  playing = false,
  currentSeconds = 0,
  durationSeconds = 1,
  onToggle,
  onSeek,
  speed = '1.0×',
  onSpeed,
  style,
  ...rest
}) {
  const progress = Math.min(1, currentSeconds / (durationSeconds || 1));
  const Back = () => /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M11 17l-5-5 5-5M18 17l-5-5 5-5"
  }));
  const Fwd = () => /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M13 17l5-5-5-5M6 17l5-5-5-5"
  }));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      padding: '12px 20px',
      background: 'var(--surface-card)',
      borderTop: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-lg)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: 240,
      flex: '0 0 auto',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      background: 'var(--ink-800)',
      flex: '0 0 auto'
    }
  }, cover && /*#__PURE__*/React.createElement("img", {
    src: cover,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-primary)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, guest))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    label: "Back 15s",
    size: "sm"
  }, /*#__PURE__*/React.createElement(Back, null)), /*#__PURE__*/React.createElement(__ds_scope.PlayButton, {
    playing: playing,
    onToggle: onToggle,
    size: 46
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    label: "Forward 15s",
    size: "sm"
  }, /*#__PURE__*/React.createElement(Fwd, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Timestamp, {
    seconds: currentSeconds
  }), /*#__PURE__*/React.createElement(__ds_scope.Waveform, {
    progress: progress,
    bars: 80,
    height: 34,
    onSeek: onSeek,
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Timestamp, {
    seconds: durationSeconds
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onSpeed,
    style: {
      flex: '0 0 auto',
      height: 32,
      padding: '0 10px',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      background: 'var(--surface-sunken)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer'
    }
  }, speed));
}
Object.assign(__ds_scope, { AudioPlayerBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/AudioPlayerBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tabs — underline-style section switcher. Controlled or uncontrolled.
 * items: [{ id, label, badge? }].
 */
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.id);
  const active = value !== undefined ? value : internal;
  const select = id => {
    if (value === undefined) setInternal(id);
    onChange && onChange(id);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--border-default)',
      ...style
    }
  }, rest), items.map(it => {
    const isActive = it.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      role: "tab",
      "aria-selected": isActive,
      type: "button",
      onClick: () => select(it.id),
      style: {
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '12px 14px',
        marginBottom: -1,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        fontWeight: isActive ? 700 : 500,
        color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
        borderBottom: `2px solid ${isActive ? 'var(--ink-900)' : 'transparent'}`,
        transition: 'color var(--duration-fast) var(--ease-standard)'
      }
    }, it.label, it.badge != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 500,
        padding: '1px 6px',
        borderRadius: 'var(--radius-sm)',
        background: isActive ? 'var(--ink-900)' : 'var(--surface-sunken)',
        color: isActive ? 'var(--paper)' : 'var(--text-muted)'
      }
    }, it.badge));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/cover-art/Covers.jsx
try { (() => {
/* Construction CEO — Cover art & title cards UI kit */
const NS = window.ConstructionCEODesignSystem_6d73cf;
const {
  Logo,
  Avatar,
  Badge,
  Waveform,
  Timestamp
} = NS;
const EP = window.CCDATA.episodes[0];

/* A labeled artboard wrapper */
function Frame({
  label,
  dims,
  w,
  h,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--steel-300)'
    }
  }, "\xB7 ", dims)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      border: '1px solid var(--border-subtle)',
      boxShadow: 'var(--shadow-sm)'
    }
  }, children));
}

/* Texture + ochre glow shared by ink artboards */
const inkBg = {
  background: 'linear-gradient(160deg, #20242b 0%, #16181c 60%, #101216 100%)',
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden'
};
const Hatch = () => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    inset: 0,
    background: 'repeating-linear-gradient(120deg, rgba(255,255,255,0.022) 0 16px, transparent 16px 36px)'
  }
});
const Glow = ({
  x = '85%',
  y = '12%'
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    left: x,
    top: y,
    width: 220,
    height: 220,
    transform: 'translate(-50%,-50%)',
    background: 'radial-gradient(circle, rgba(192,132,62,0.22), transparent 65%)'
  }
});

/* 1:1 Show cover */
function ShowCover() {
  return /*#__PURE__*/React.createElement("div", {
    className: "theme-dark",
    style: inkBg
  }, /*#__PURE__*/React.createElement(Hatch, null), /*#__PURE__*/React.createElement(Glow, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 36,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '0.14em',
      color: 'var(--ochre-400)',
      textTransform: 'uppercase'
    }
  }, "The Podcast"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '0.14em',
      color: 'var(--steel-400)',
      textTransform: 'uppercase'
    }
  }, "Est. 2024")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "monogram",
    size: 104
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 33,
      lineHeight: 1,
      letterSpacing: '-0.01em',
      color: 'var(--paper)',
      textTransform: 'uppercase'
    }
  }, "Construction"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 33,
      lineHeight: 1.05,
      letterSpacing: '0.02em',
      color: 'var(--ochre-500)',
      textTransform: 'uppercase'
    }
  }, "CEO"))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--steel-300)',
      textAlign: 'center',
      margin: '0 auto',
      maxWidth: '34ch',
      lineHeight: 1.5
    }
  }, "Conversations with the leaders shaping commercial & industrial construction.")));
}

/* 1:1 Episode cover */
function EpisodeCover() {
  return /*#__PURE__*/React.createElement("div", {
    className: "theme-dark",
    style: inkBg
  }, /*#__PURE__*/React.createElement(Hatch, null), /*#__PURE__*/React.createElement(Glow, {
    x: "15%",
    y: "85%"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 40,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "wordmark",
    size: 20,
    tone: "dark"
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    variant: "solid"
  }, EP.number)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--ochre-400)',
      marginBottom: 16
    }
  }, "Episode 112"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 40,
      lineHeight: 1.02,
      letterSpacing: '-0.02em',
      color: 'var(--paper)',
      margin: 0,
      maxWidth: '14ch'
    }
  }, EP.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: EP.guestName,
    size: 40,
    duotone: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: 'var(--paper)'
    }
  }, EP.guestName), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--steel-400)'
    }
  }, EP.guestRole)))));
}

/* 16:9 Quote card (social) */
function QuoteCard() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      background: 'var(--paper)',
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 36,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "monogram",
    size: 36
  }), /*#__PURE__*/React.createElement(Logo, {
    variant: "wordmark",
    size: 32
  })), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 27,
      lineHeight: 1.22,
      letterSpacing: '-0.015em',
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ochre-600)'
    }
  }, "\u201C"), "By the time you're in the field reacting, the money's already made or lost.", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ochre-600)'
    }
  }, "\u201D"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 3,
      background: 'var(--ochre-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-secondary)'
    }
  }, EP.guestName, " \xB7 ", EP.number))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'linear-gradient(150deg, #3a3f47, #20242b 60%, #16181c)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.04) 0 14px, transparent 14px 30px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, transparent 50%, rgba(192,132,62,0.28))',
      mixBlendMode: 'overlay'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 12,
      bottom: 12,
      fontFamily: 'var(--font-mono)',
      fontSize: 9,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'rgba(246,244,238,0.6)'
    }
  }, "portrait placeholder")));
}

/* 1:1 Now-playing / audiogram */
function AudiogramCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "theme-dark",
    style: inkBg
  }, /*#__PURE__*/React.createElement(Hatch, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 36,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--ochre-400)'
    }
  }, "\u25CF Now playing"), /*#__PURE__*/React.createElement(Logo, {
    variant: "monogram",
    size: 30,
    tone: "dark"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 30,
      lineHeight: 1.05,
      letterSpacing: '-0.02em',
      color: 'var(--paper)',
      margin: 0,
      maxWidth: '15ch'
    }
  }, EP.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--steel-400)',
      marginTop: 10
    }
  }, EP.guestName)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Waveform, {
    progress: 0.55,
    bars: 36,
    height: 44,
    playedColor: "var(--ochre-500)",
    trackColor: "rgba(246,244,238,0.22)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(Timestamp, {
    seconds: 2410,
    style: {
      color: 'var(--ochre-400)'
    }
  }), /*#__PURE__*/React.createElement(Timestamp, {
    seconds: EP.durationSeconds,
    style: {
      color: 'var(--steel-500)'
    }
  })))));
}
function App() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 40,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 36,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    label: "Show cover",
    dims: "1:1 \xB7 3000px",
    w: 360,
    h: 360
  }, /*#__PURE__*/React.createElement(ShowCover, null)), /*#__PURE__*/React.createElement(Frame, {
    label: "Episode cover",
    dims: "1:1 \xB7 3000px",
    w: 360,
    h: 360
  }, /*#__PURE__*/React.createElement(EpisodeCover, null)), /*#__PURE__*/React.createElement(Frame, {
    label: "Quote card",
    dims: "16:9 \xB7 social",
    w: 560,
    h: 315
  }, /*#__PURE__*/React.createElement(QuoteCard, null)), /*#__PURE__*/React.createElement(Frame, {
    label: "Audiogram / now playing",
    dims: "1:1 \xB7 social",
    w: 360,
    h: 360
  }, /*#__PURE__*/React.createElement(AudiogramCard, null)));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/cover-art/Covers.jsx", error: String((e && e.message) || e) }); }

// ui_kits/episode/Episode.jsx
try { (() => {
/* Construction CEO — Episode page UI kit */
const NS = window.ConstructionCEODesignSystem_6d73cf;
const {
  Logo,
  Button,
  IconButton,
  Tag,
  Badge,
  Avatar,
  Divider,
  Card,
  PlayButton,
  Waveform,
  Timestamp,
  Tabs,
  AudioPlayerBar,
  Input
} = NS;
const Ic = {
  search: s => /*#__PURE__*/React.createElement("svg", {
    width: s || 16,
    height: s || 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  arrow: s => /*#__PURE__*/React.createElement("svg", {
    width: s || 16,
    height: s || 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 6l6 6-6 6"
  })),
  share: () => /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "5",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "19",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"
  })),
  bookmark: () => /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
  })),
  download: () => /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3v12M7 10l5 5 5-5M5 21h14"
  }))
};
const EP = window.CCDATA.episodes[0];
const CHAPTERS = [{
  t: 0,
  label: 'Cold open: the 60-day rule'
}, {
  t: 184,
  label: 'Why schedule is a P&L lever'
}, {
  t: 902,
  label: 'Bringing concrete in-house'
}, {
  t: 1740,
  label: 'Hiring superintendents who own margin'
}, {
  t: 2680,
  label: 'The dashboard Dana checks daily'
}, {
  t: 3510,
  label: 'Advice to a $50M contractor'
}];
const TRANSCRIPT = [{
  t: 12,
  who: 'Host',
  text: "Dana, you've said the margin on a job is mostly decided before anyone pours concrete. Unpack that."
}, {
  t: 38,
  who: 'Dana Whitfield',
  text: "It is. By the time you're in the field reacting, the money's already made or lost. The schedule you commit to in the first sixty days — the sequencing, the long-lead buys, the crew plan — that's the P&L. Execution is just protecting it."
}, {
  t: 96,
  who: 'Host',
  text: "So when a job goes sideways, you don't look at the field first."
}, {
  t: 110,
  who: 'Dana Whitfield',
  text: "Never. I look at the assumptions. Almost every overrun traces back to a schedule that was optimistic on day one and nobody re-baselined. The field gets blamed for a planning failure."
}, {
  t: 168,
  who: 'Host',
  text: "You brought self-perform concrete back in-house after years of subbing it out. That's a big bet on controlling the schedule."
}, {
  t: 190,
  who: 'Dana Whitfield',
  text: "Concrete is the critical path on most of our work. If I don't control it, I don't control my margin — I'm renting my own risk back from a sub. It cost us to build that capability, but it bought us the one thing money can't: certainty on the front end."
}];
function Header() {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'rgba(246,244,238,0.86)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1180,
      margin: '0 auto',
      padding: '0 28px',
      height: 68,
      display: 'flex',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "lockup",
    size: 26
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 4,
      marginLeft: 12
    }
  }, ['Episodes', 'Guests', 'Topics', 'About'].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      padding: '8px 12px',
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--text-secondary)'
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(IconButton, {
    label: "Search"
  }, /*#__PURE__*/React.createElement(Ic.search, null)), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "sm"
  }, "Subscribe")));
}
function EpisodeHero({
  playing,
  onPlay,
  progress,
  onSeek
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "theme-dark",
    style: {
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'repeating-linear-gradient(120deg, rgba(255,255,255,0.02) 0 18px, transparent 18px 40px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 1180,
      margin: '0 auto',
      padding: '40px 28px 44px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--steel-400)',
      letterSpacing: '0.04em',
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--steel-300)'
    }
  }, "Episodes"), " / Season 4 / ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ochre-400)'
    }
  }, EP.number)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    variant: "solid"
  }, "Episode 112"), /*#__PURE__*/React.createElement(Badge, {
    tone: "inverse",
    variant: "outline",
    style: {
      color: 'var(--steel-300)',
      borderColor: 'var(--border-inverse)'
    }
  }, "Risk & margin")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 50,
      fontWeight: 800,
      letterSpacing: '-0.025em',
      lineHeight: 1.03,
      marginBottom: 20,
      maxWidth: '15ch',
      color: 'var(--paper-50)'
    }
  }, EP.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: EP.guestName,
    size: 40,
    duotone: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15
    }
  }, EP.guestName), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--steel-400)'
    }
  }, EP.guestRole)), /*#__PURE__*/React.createElement(Divider, {
    orientation: "vertical",
    style: {
      background: 'var(--border-inverse)',
      height: 32
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--steel-400)'
    }
  }, EP.date, " \xB7 1h 13m")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: onPlay,
    leftIcon: /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "currentColor"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M8 5v14l11-7z"
    }))
  }, playing ? 'Pause' : 'Play episode'), /*#__PURE__*/React.createElement(IconButton, {
    label: "Bookmark",
    variant: "secondary",
    style: {
      background: 'transparent',
      color: 'var(--paper)',
      borderColor: 'var(--border-inverse)'
    }
  }, /*#__PURE__*/React.createElement(Ic.bookmark, null)), /*#__PURE__*/React.createElement(IconButton, {
    label: "Share",
    variant: "secondary",
    style: {
      background: 'transparent',
      color: 'var(--paper)',
      borderColor: 'var(--border-inverse)'
    }
  }, /*#__PURE__*/React.createElement(Ic.share, null)), /*#__PURE__*/React.createElement(IconButton, {
    label: "Download",
    variant: "secondary",
    style: {
      background: 'transparent',
      color: 'var(--paper)',
      borderColor: 'var(--border-inverse)'
    }
  }, /*#__PURE__*/React.createElement(Ic.download, null)))), /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '1',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--border-inverse)',
      position: 'relative',
      background: 'linear-gradient(155deg, #3a3f47, #20242b 55%, #14161a)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.04) 0 14px, transparent 14px 30px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(PlayButton, {
    playing: playing,
    onToggle: onPlay,
    size: 76
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 20,
      right: 20,
      bottom: 20
    }
  }, /*#__PURE__*/React.createElement(Waveform, {
    progress: progress,
    bars: 44,
    height: 36,
    onSeek: onSeek,
    playedColor: "var(--ochre-500)",
    trackColor: "rgba(246,244,238,0.26)"
  }))))));
}
function ShowNotes({
  onSeek
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.65,
      color: 'var(--text-secondary)',
      marginBottom: 20
    }
  }, EP.blurb), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.7,
      color: 'var(--text-primary)',
      marginBottom: 28
    }
  }, "Dana Whitfield runs one of the largest privately held mechanical contractors in the country. In this conversation she makes the case that operational excellence is mostly a planning discipline \u2014 and that the contractors who win are the ones who treat the schedule as a financial instrument, not a wall chart."), /*#__PURE__*/React.createElement(Divider, {
    label: "Chapters",
    style: {
      margin: '28px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, CHAPTERS.map((c, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => onSeek(c.t / EP.durationSeconds),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '12px 8px',
      border: 'none',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'transparent',
      cursor: 'pointer',
      textAlign: 'left',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement(Timestamp, {
    seconds: c.t,
    onClick: () => {}
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--text-primary)'
    }
  }, c.label), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(Ic.arrow, {
    s: 14
  }))))));
}
function Transcript({
  onSeek
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, TRANSCRIPT.map((line, i) => {
    const isGuest = line.who !== 'Host';
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'grid',
        gridTemplateColumns: '64px 1fr',
        gap: 16,
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement(Timestamp, {
      seconds: line.t,
      onClick: () => onSeek(line.t / EP.durationSeconds)
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: isGuest ? 'var(--text-accent)' : 'var(--text-muted)',
        marginBottom: 6
      }
    }, line.who), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 16,
        lineHeight: 1.65,
        color: 'var(--text-primary)'
      }
    }, line.text)));
  }));
}
function Sidebar() {
  const related = window.CCDATA.episodes.slice(1, 4);
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: EP.guestName,
    size: 52,
    duotone: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 16
    }
  }, EP.guestName), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, EP.guestRole))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: 1.6,
      color: 'var(--text-secondary)',
      marginBottom: 16
    }
  }, "Dana has led Whitfield Industrial for 14 years, growing it from a regional mechanical sub into a national self-perform contractor."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    fullWidth: true,
    rightIcon: /*#__PURE__*/React.createElement(Ic.arrow, {
      s: 14
    })
  }, "All episodes with Dana")), /*#__PURE__*/React.createElement(Card, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cc-eyebrow",
    style: {
      marginBottom: 16
    }
  }, "More on risk & margin"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, related.map((ep, i) => /*#__PURE__*/React.createElement("a", {
    key: ep.id,
    href: "#",
    style: {
      display: 'block',
      padding: '12px 0',
      borderTop: i ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-muted)',
      marginBottom: 4
    }
  }, ep.number), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      lineHeight: 1.3,
      color: 'var(--text-primary)'
    }
  }, ep.title))))));
}
function App() {
  const [tab, setTab] = React.useState('notes');
  const [playing, setPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0.16);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 78
    }
  }, /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement(EpisodeHero, {
    playing: playing,
    onPlay: () => setPlaying(p => !p),
    progress: progress,
    onSeek: setProgress
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1180,
      margin: '0 auto',
      padding: '48px 28px',
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr',
      gap: 56,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    style: {
      marginBottom: 28
    },
    items: [{
      id: 'notes',
      label: 'Show notes'
    }, {
      id: 'transcript',
      label: 'Transcript',
      badge: '73m'
    }, {
      id: 'comments',
      label: 'Discussion',
      badge: 24
    }]
  }), tab === 'notes' && /*#__PURE__*/React.createElement(ShowNotes, {
    onSeek: setProgress
  }), tab === 'transcript' && /*#__PURE__*/React.createElement(Transcript, {
    onSeek: setProgress
  }), tab === 'comments' && /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      fontSize: 15
    }
  }, "Discussion is reserved for subscribers.")), /*#__PURE__*/React.createElement(Sidebar, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement(AudioPlayerBar, {
    title: EP.title,
    guest: `${EP.guestName} · ${EP.number}`,
    playing: playing,
    currentSeconds: Math.round(progress * EP.durationSeconds),
    durationSeconds: EP.durationSeconds,
    onToggle: () => setPlaying(p => !p),
    onSeek: setProgress,
    speed: "1.0\xD7"
  })));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/episode/Episode.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Site.jsx
try { (() => {
/* Construction CEO — Marketing website UI kit */
const NS = window.ConstructionCEODesignSystem_6d73cf;
const {
  Logo,
  Button,
  IconButton,
  Tag,
  Badge,
  Avatar,
  Divider,
  PlayButton,
  Waveform,
  Timestamp,
  EpisodeCard,
  AudioPlayerBar,
  Input
} = NS;

/* ---- small inline icons (Lucide-style stroke) ---- */
const Ic = {
  search: p => /*#__PURE__*/React.createElement("svg", {
    width: p?.s || 18,
    height: p?.s || 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  arrow: p => /*#__PURE__*/React.createElement("svg", {
    width: p?.s || 16,
    height: p?.s || 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 6l6 6-6 6"
  })),
  apple: () => /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M16 1c.1 1.3-.4 2.5-1.2 3.4-.8.9-2 1.6-3.2 1.5-.1-1.2.5-2.5 1.2-3.3C13.6 1.6 14.9 1 16 1zm3.6 16.3c-.5 1.2-.8 1.7-1.5 2.8-1 1.5-2.4 3.4-4.1 3.4-1.5 0-1.9-1-4-1-2 0-2.5 1-4 1-1.7 0-3-1.7-4-3.2C-1 19-1.3 13.7 1.3 11c1.2-1.4 2.7-2.2 4.3-2.2 1.6 0 2.6 1 4 1 1.3 0 2.1-1 4-1 1.4 0 2.9.8 4 2.1-3.5 1.9-3 7 .9 8.4z"
  })),
  spotify: () => /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 14.4a.6.6 0 01-.9.2c-2.4-1.5-5.5-1.8-9.1-1a.6.6 0 11-.3-1.2c4-.9 7.4-.5 10.1 1.1.3.2.4.6.2.9zm1.2-2.7a.8.8 0 01-1 .3c-2.8-1.7-7-2.2-10.2-1.2a.8.8 0 11-.5-1.5c3.7-1.1 8.3-.6 11.5 1.4.3.2.5.7.2 1zm.1-2.8C14.6 8.9 9 8.7 5.8 9.7a.9.9 0 11-.6-1.8C9 6.7 15.2 6.9 19 9.2a.9.9 0 11-1 1.6z"
  }))
};

/* ---- Header ---- */
function SiteHeader({
  onSubscribe
}) {
  const links = ['Episodes', 'Guests', 'Topics', 'About'];
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return /*#__PURE__*/React.createElement("header", {
    className: "theme-dark",
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: scrolled ? 'rgba(22,20,15,0.72)' : 'var(--ink-950)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.10)',
      transition: 'background var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '0 28px',
      height: 68,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "monogram",
    size: 34
  }), /*#__PURE__*/React.createElement(Logo, {
    variant: "wordmark",
    size: 28,
    tone: "dark"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, links.map((l, i) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      padding: '8px 12px',
      fontSize: 14,
      fontWeight: 500,
      color: i === 0 ? 'var(--paper-50)' : 'var(--concrete-300)'
    }
  }, l))), /*#__PURE__*/React.createElement(IconButton, {
    label: "Search episodes",
    variant: "inverse"
  }, /*#__PURE__*/React.createElement(Ic.search, {
    s: 18
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: onSubscribe
  }, "Subscribe"))));
}

/* ---- Hero: featured episode on ink ---- */
function Hero({
  ep,
  playing,
  onPlay,
  progress
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "theme-dark",
    style: {
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'repeating-linear-gradient(120deg, rgba(255,255,255,0.02) 0 18px, transparent 18px 40px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -120,
      right: -80,
      width: 360,
      height: 360,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(192,132,62,0.16), transparent 65%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 1200,
      margin: '0 auto',
      padding: '64px 28px 56px',
      display: 'grid',
      gridTemplateColumns: '1.35fr 1fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "cc-eyebrow",
    style: {
      color: 'var(--ochre-400)',
      marginBottom: 18
    }
  }, "Latest episode \xB7 ", ep.number), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 56,
      fontWeight: 800,
      letterSpacing: '-0.025em',
      lineHeight: 1.02,
      color: 'var(--paper)',
      marginBottom: 20,
      maxWidth: '15ch'
    }
  }, ep.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--steel-300)',
      maxWidth: '52ch',
      marginBottom: 28
    }
  }, ep.blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 30
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: ep.guestName,
    size: 44,
    duotone: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15
    }
  }, ep.guestName), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--steel-400)'
    }
  }, ep.guestRole))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    leftIcon: /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "currentColor"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M8 5v14l11-7z"
    })),
    onClick: onPlay
  }, playing ? 'Pause episode' : 'Play episode'), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    rightIcon: /*#__PURE__*/React.createElement(Ic.arrow, null),
    style: {
      background: 'transparent',
      color: 'var(--paper)',
      borderColor: 'var(--border-inverse)'
    }
  }, "Show notes"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '1',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--border-inverse)',
      position: 'relative',
      background: 'linear-gradient(155deg, #3a3f47, #20242b 55%, #14161a)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.04) 0 14px, transparent 14px 30px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(PlayButton, {
    playing: playing,
    onToggle: onPlay,
    size: 84
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 22,
      right: 22,
      bottom: 22
    }
  }, /*#__PURE__*/React.createElement(Waveform, {
    progress: progress,
    bars: 48,
    height: 40,
    playedColor: "var(--ochre-500)",
    trackColor: "rgba(246,244,238,0.28)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(Timestamp, {
    seconds: Math.round(progress * ep.durationSeconds),
    style: {
      color: 'var(--ochre-400)'
    }
  }), /*#__PURE__*/React.createElement(Timestamp, {
    seconds: ep.durationSeconds,
    style: {
      color: 'var(--steel-400)'
    }
  })))))));
}

/* ---- Episode list with topic filter ---- */
function EpisodeList({
  episodes,
  playingId,
  onPlay
}) {
  const topics = ['All', ...window.CCDATA.topics];
  const [active, setActive] = React.useState('All');
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '64px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "cc-eyebrow",
    style: {
      marginBottom: 10
    }
  }, "The archive \xB7 112 episodes"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 34,
      fontWeight: 800,
      letterSpacing: '-0.02em'
    }
  }, "Recent conversations")), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    rightIcon: /*#__PURE__*/React.createElement(Ic.arrow, null)
  }, "Browse all")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 28
    }
  }, topics.map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    active: active === t,
    onClick: () => setActive(t)
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, episodes.map(ep => /*#__PURE__*/React.createElement(EpisodeCard, {
    key: ep.id,
    number: ep.number,
    title: ep.title,
    guestName: ep.guestName,
    guestRole: ep.guestRole,
    durationSeconds: ep.durationSeconds,
    topics: ep.topics,
    playing: playingId === ep.id,
    onPlay: () => onPlay(ep.id),
    onClick: () => onPlay(ep.id)
  }))));
}

/* ---- Newsletter strip ---- */
function Newsletter() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-raised)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '48px 28px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "cc-eyebrow",
    style: {
      marginBottom: 12
    }
  }, "The Brief"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      marginBottom: 8
    }
  }, "One signal-dense email per episode."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--text-secondary)',
      maxWidth: '46ch'
    }
  }, "The argument, the numbers, and the one decision worth stealing \u2014 for operators who don't have an hour.")), /*#__PURE__*/React.createElement("form", {
    style: {
      display: 'flex',
      gap: 10
    },
    onSubmit: e => e.preventDefault()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "you@firm.com"
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    type: "submit",
    rightIcon: /*#__PURE__*/React.createElement(Ic.arrow, null)
  }, "Subscribe"))));
}

/* ---- Footer ---- */
function SiteFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "theme-dark",
    style: {
      background: 'var(--ink-900)',
      color: 'var(--paper)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '52px 28px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      flexWrap: 'wrap',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "monogram",
    size: 48
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: 9,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--concrete-300)'
    }
  }, "The podcast for industry leaders"), /*#__PURE__*/React.createElement(Logo, {
    variant: "wordmark",
    size: 38,
    tone: "dark"
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--steel-400)',
      marginTop: 16,
      lineHeight: 1.6
    }
  }, window.CCDATA.show.tagline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    style: {
      background: 'transparent',
      color: 'var(--paper)',
      borderColor: 'var(--border-inverse)'
    },
    leftIcon: /*#__PURE__*/React.createElement(Ic.apple, null)
  }, "Apple"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    style: {
      background: 'transparent',
      color: 'var(--paper)',
      borderColor: 'var(--border-inverse)'
    },
    leftIcon: /*#__PURE__*/React.createElement(Ic.spotify, null)
  }, "Spotify"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 64
    }
  }, [['Show', ['Episodes', 'Guests', 'Topics', 'Transcripts']], ['Company', ['About', 'Press', 'Advertise', 'Contact']]].map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    className: "cc-eyebrow",
    style: {
      color: 'var(--steel-400)',
      marginBottom: 14
    }
  }, h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    href: "#",
    style: {
      fontSize: 14,
      color: 'var(--steel-300)'
    }
  }, it))))))), /*#__PURE__*/React.createElement(Divider, {
    style: {
      margin: '36px 0 20px',
      background: 'var(--border-inverse)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--steel-500)',
      letterSpacing: '0.04em'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Construction CEO"), /*#__PURE__*/React.createElement("span", null, "Built, not hyped."))));
}

/* ---- App ---- */
function App() {
  const eps = window.CCDATA.episodes;
  const featured = eps.find(e => e.featured) || eps[0];
  const [playingId, setPlayingId] = React.useState(null);
  const [progress, setProgress] = React.useState(0.34);
  const playing = playingId != null;
  const current = eps.find(e => e.id === playingId) || featured;
  const toggle = id => setPlayingId(p => p === id ? null : id);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: playing ? 78 : 0
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    onSubscribe: () => {}
  }), /*#__PURE__*/React.createElement(Hero, {
    ep: featured,
    playing: playingId === featured.id,
    onPlay: () => toggle(featured.id),
    progress: progress
  }), /*#__PURE__*/React.createElement(EpisodeList, {
    episodes: eps,
    playingId: playingId,
    onPlay: toggle
  }), /*#__PURE__*/React.createElement(Newsletter, null), /*#__PURE__*/React.createElement(SiteFooter, null), playing && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement(AudioPlayerBar, {
    title: current.title,
    guest: `${current.guestName} · ${current.number}`,
    playing: true,
    currentSeconds: Math.round(progress * current.durationSeconds),
    durationSeconds: current.durationSeconds,
    onToggle: () => setPlayingId(null),
    onSeek: setProgress,
    speed: "1.0\xD7"
  })));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Site.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* Construction CEO — sample content for UI kits (fictional). */
window.CCDATA = {
  show: {
    title: 'Construction CEO',
    tagline: 'Candid, long-form conversations with the leaders shaping commercial and industrial construction.'
  },
  topics: ['Risk & margin', 'Field operations', 'Prefabrication', 'Labor', 'Capital', 'Technology', 'M&A'],
  episodes: [{
    id: 112,
    number: 'S4 · E12',
    title: 'The margin is in the schedule',
    guestName: 'Dana Whitfield',
    guestRole: 'CEO, Whitfield Industrial',
    blurb: 'Scaling a mechanical contractor past a billion in revenue without losing the field — and why the P&L lives or dies in the first sixty days of a job.',
    durationSeconds: 4380,
    date: 'Apr 18, 2026',
    topics: ['scheduling', 'margin', 'prefab'],
    featured: true
  }, {
    id: 111,
    number: 'S4 · E11',
    title: 'What private equity actually wants from a contractor',
    guestName: 'Marcus Reyes',
    guestRole: 'Managing Partner, Keystone Capital',
    blurb: 'The diligence questions that kill deals, and how founders should think about recapitalizing without selling the culture.',
    durationSeconds: 3920,
    date: 'Apr 11, 2026',
    topics: ['capital', 'm&a', 'valuation']
  }, {
    id: 110,
    number: 'S4 · E10',
    title: 'Self-perform or subcontract: the bet that defines a GC',
    guestName: 'Priya Nair',
    guestRole: 'President, Cardinal Construction',
    blurb: 'Why Cardinal brought concrete back in-house, what it cost, and the risk math behind controlling your own critical path.',
    durationSeconds: 4115,
    date: 'Apr 4, 2026',
    topics: ['self-perform', 'risk', 'operations']
  }, {
    id: 109,
    number: 'S4 · E9',
    title: 'The labor pipeline is a capital allocation problem',
    guestName: 'Tom Bryce',
    guestRole: 'CEO, Bryce Mechanical',
    blurb: 'Treating apprenticeship like an investment portfolio — and the unglamorous systems that keep skilled crews from walking.',
    durationSeconds: 3680,
    date: 'Mar 28, 2026',
    topics: ['labor', 'training', 'retention']
  }, {
    id: 108,
    number: 'S4 · E8',
    title: 'Reading a megaproject before you bid it',
    guestName: 'Helen Vargas',
    guestRole: 'COO, Meridian Builders',
    blurb: 'The signals Helen looks for in an owner, a design team, and a site before committing nine figures of bonding capacity.',
    durationSeconds: 4450,
    date: 'Mar 21, 2026',
    topics: ['bidding', 'megaprojects', 'risk']
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.AudioPlayerBar = __ds_scope.AudioPlayerBar;

__ds_ns.EpisodeCard = __ds_scope.EpisodeCard;

__ds_ns.PlayButton = __ds_scope.PlayButton;

__ds_ns.Timestamp = __ds_scope.Timestamp;

__ds_ns.Waveform = __ds_scope.Waveform;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
