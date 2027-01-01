// Remy, DreamShift's website chat. Built into public-remy/remy/widget.js by "npm run build:remy".
// Add to a page:  <script src="…/widget.js" data-api="https://your-worker.workers.dev" defer></script>
(() => {
  if (window.Remy) return;
  const script = document.currentScript;
  const API = (script?.dataset.api ?? "").replace(/\/+$/, "");
  const WAVE = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20240%22%20width%3D%22400%22%20height%3D%22480%22%3E%3Cellipse%20class%3D%22r-shadow%22%20cx%3D%22100%22%20cy%3D%22232%22%20rx%3D%2252%22%20ry%3D%226%22%20fill%3D%22rgba(0%2C0%2C0%2C.18)%22%20%2F%3E%0A%20%20%20%20%3Cg%20class%3D%22r-all%22%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Crect%20x%3D%2244%22%20y%3D%22142%22%20width%3D%2222%22%20height%3D%2258%22%20rx%3D%2210%22%20fill%3D%22%234a0f24%22%20%2F%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22134%22%20y%3D%22142%22%20width%3D%2222%22%20height%3D%2258%22%20rx%3D%2210%22%20fill%3D%22%234a0f24%22%20%2F%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cellipse%20cx%3D%2280%22%20cy%3D%22224%22%20rx%3D%2215%22%20ry%3D%228%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%3Cellipse%20cx%3D%22120%22%20cy%3D%22224%22%20rx%3D%2215%22%20ry%3D%228%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-body%22%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%22186%22%20rx%3D%2244%22%20ry%3D%2240%22%20fill%3D%22%23c98a4b%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%22200%22%20rx%3D%2228%22%20ry%3D%2222%22%20fill%3D%22%23ecc395%22%20opacity%3D%22.7%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M58%20150%20Q100%20136%20142%20150%20L146%20198%20Q100%20210%2054%20198%20Z%22%20fill%3D%22%237a1f3d%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M56%20186%20Q100%20200%20144%20186%20L145%20196%20Q100%20208%2055%20196%20Z%22%20fill%3D%22%23f2b01e%22%20opacity%3D%22.95%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M66%20148%20L74%20200%22%20stroke%3D%22%234a0f24%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M134%20148%20L126%20200%22%20stroke%3D%22%234a0f24%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%22100%22%20cy%3D%22172%22%20r%3D%2215%22%20fill%3D%22%234a0f24%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%222.4%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22100%22%20y%3D%22170%22%20text-anchor%3D%22middle%22%20font-size%3D%227.2%22%20font-weight%3D%22800%22%20fill%3D%22%23fff%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3EDREAM%3C%2Ftext%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22100%22%20y%3D%22179%22%20text-anchor%3D%22middle%22%20font-size%3D%227.2%22%20font-weight%3D%22800%22%20fill%3D%22%23fff%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3ESHIFT%3C%2Ftext%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M108.6%20176.5%20l1.6%20-2.6%20l1.6%202.6%20z%22%20fill%3D%22%23f2b01e%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-arm-l%22%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M60%20156%20Q40%20172%2036%20186%22%20stroke%3D%22%23c98a4b%22%20stroke-width%3D%2215%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M60%20154%20Q52%20158%2048%20166%22%20stroke%3D%22%237a1f3d%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M48%20166%20l-3%204%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.0%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%2235%22%20cy%3D%22188%22%20r%3D%228.5%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M64%20132%20Q100%20156%20136%20132%22%20stroke%3D%22%234a0f24%22%20stroke-width%3D%226%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-head%22%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-ear-l%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2244%22%20r%3D%2217%22%20fill%3D%22%23c98a4b%22%20%2F%3E%3Ccircle%20cx%3D%2251%22%20cy%3D%2246%22%20r%3D%229.5%22%20fill%3D%22%23d98c7c%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-ear-r%22%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2244%22%20r%3D%2217%22%20fill%3D%22%23c98a4b%22%20%2F%3E%3Ccircle%20cx%3D%22149%22%20cy%3D%2246%22%20r%3D%229.5%22%20fill%3D%22%23d98c7c%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M50%2050%20Q26%2052%2020%2068%20Q36%2064%2054%2062%20Z%22%20fill%3D%22%234a0f24%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%2286%22%20rx%3D%2258%22%20ry%3D%2252%22%20fill%3D%22%23c98a4b%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%22106%22%20rx%3D%2231%22%20ry%3D%2223%22%20fill%3D%22%23ecc395%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M52%2058%20Q58%2020%20100%2019%20Q142%2020%20148%2058%20Q100%2044%2052%2058%20Z%22%20fill%3D%22%237a1f3d%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Crect%20x%3D%2285%22%20y%3D%2243%22%20width%3D%2230%22%20height%3D%228%22%20rx%3D%224%22%20fill%3D%22%23f2b01e%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cg%20fill%3D%22%234a0f24%22%3E%3Ccircle%20cx%3D%2291%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3Ccircle%20cx%3D%2297%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3Ccircle%20cx%3D%22103%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3Ccircle%20cx%3D%22109%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22r-brow%22%20d%3D%22M68%2066%20Q78%2060%2088%2065%22%20stroke%3D%22%23a96d36%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22r-brow%20r-brow-r%22%20d%3D%22M112%2065%20Q122%2060%20132%2066%22%20stroke%3D%22%23a96d36%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-eyes%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2278%22%20cy%3D%2282%22%20rx%3D%2211%22%20ry%3D%2213%22%20fill%3D%22%23fff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22122%22%20cy%3D%2282%22%20rx%3D%2211%22%20ry%3D%2213%22%20fill%3D%22%23fff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-pupils%22%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2278%22%20cy%3D%2283%22%20rx%3D%228.2%22%20ry%3D%229.6%22%20fill%3D%22%233b2314%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22122%22%20cy%3D%2283%22%20rx%3D%228.2%22%20ry%3D%229.6%22%20fill%3D%22%233b2314%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%2281%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23fff%22%20%2F%3E%3Ccircle%20cx%3D%22125%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23fff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%2275.5%22%20cy%3D%2287%22%20r%3D%221.3%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%20%2F%3E%3Ccircle%20cx%3D%22119.5%22%20cy%3D%2287%22%20r%3D%221.3%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2262%22%20cy%3D%22104%22%20rx%3D%229%22%20ry%3D%225.5%22%20fill%3D%22%23e98a7a%22%20opacity%3D%22.35%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22138%22%20cy%3D%22104%22%20rx%3D%229%22%20ry%3D%225.5%22%20fill%3D%22%23e98a7a%22%20opacity%3D%22.35%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M91%2097%20Q100%2092%20109%2097%20Q107%20105%20100%20106%20Q93%20105%2091%2097%20Z%22%20fill%3D%22%233b2314%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2297%22%20cy%3D%2296.5%22%20rx%3D%223%22%20ry%3D%221.4%22%20fill%3D%22%23fff%22%20opacity%3D%22.35%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-mouth%20r-mouth-open%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M86%20112%20Q100%20130%20114%20112%20Q100%20117%2086%20112%20Z%22%20fill%3D%22%235a1620%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%22121%22%20rx%3D%226.5%22%20ry%3D%223.6%22%20fill%3D%22%23e9707a%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cg%20stroke%3D%22%23a96d36%22%20stroke-width%3D%221%22%20opacity%3D%22.55%22%20stroke-linecap%3D%22round%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M74%20104%20L56%20100%22%20%2F%3E%3Cpath%20d%3D%22M74%20108%20L57%20110%22%20%2F%3E%3Cpath%20d%3D%22M126%20104%20L144%20100%22%20%2F%3E%3Cpath%20d%3D%22M126%20108%20L143%20110%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cg%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%22132%22%20r%3D%2210%22%20fill%3D%22%234a0f24%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%222.5%22%20%2F%3E%3Ccircle%20cx%3D%22136%22%20cy%3D%22132%22%20r%3D%2210%22%20fill%3D%22%234a0f24%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%222.5%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-arm-r%22%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M140%20154%20Q158%20138%20166%20116%22%20stroke%3D%22%23c98a4b%22%20stroke-width%3D%2215%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M140%20156%20Q148%20150%20152%20142%22%20stroke%3D%22%237a1f3d%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M150%20145%20L154%20139%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22butt%22%20fill%3D%22none%22%20opacity%3D%220%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-paw%22%3E%3Ccircle%20cx%3D%22167%22%20cy%3D%22112%22%20r%3D%229%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cg%20fill%3D%22%236b4426%22%3E%3Ccircle%20cx%3D%22161%22%20cy%3D%22104%22%20r%3D%223.4%22%20%2F%3E%3Ccircle%20cx%3D%22167%22%20cy%3D%22102%22%20r%3D%223.4%22%20%2F%3E%3Ccircle%20cx%3D%22173%22%20cy%3D%22104%22%20r%3D%223.4%22%20%2F%3E%3C%2Fg%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E", HEAD = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%2214%2012%20172%20140%22%20width%3D%22344%22%20height%3D%22280%22%3E%0A%20%20%20%20%3Cg%20class%3D%22r-all%22%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Crect%20x%3D%2244%22%20y%3D%22142%22%20width%3D%2222%22%20height%3D%2258%22%20rx%3D%2210%22%20fill%3D%22%234a0f24%22%20%2F%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22134%22%20y%3D%22142%22%20width%3D%2222%22%20height%3D%2258%22%20rx%3D%2210%22%20fill%3D%22%234a0f24%22%20%2F%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cellipse%20cx%3D%2280%22%20cy%3D%22224%22%20rx%3D%2215%22%20ry%3D%228%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%3Cellipse%20cx%3D%22120%22%20cy%3D%22224%22%20rx%3D%2215%22%20ry%3D%228%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-body%22%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%22186%22%20rx%3D%2244%22%20ry%3D%2240%22%20fill%3D%22%23c98a4b%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%22200%22%20rx%3D%2228%22%20ry%3D%2222%22%20fill%3D%22%23ecc395%22%20opacity%3D%22.7%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M58%20150%20Q100%20136%20142%20150%20L146%20198%20Q100%20210%2054%20198%20Z%22%20fill%3D%22%237a1f3d%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M56%20186%20Q100%20200%20144%20186%20L145%20196%20Q100%20208%2055%20196%20Z%22%20fill%3D%22%23f2b01e%22%20opacity%3D%22.95%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M66%20148%20L74%20200%22%20stroke%3D%22%234a0f24%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M134%20148%20L126%20200%22%20stroke%3D%22%234a0f24%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%22100%22%20cy%3D%22172%22%20r%3D%2215%22%20fill%3D%22%234a0f24%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%222.4%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22100%22%20y%3D%22170%22%20text-anchor%3D%22middle%22%20font-size%3D%227.2%22%20font-weight%3D%22800%22%20fill%3D%22%23fff%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3EDREAM%3C%2Ftext%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22100%22%20y%3D%22179%22%20text-anchor%3D%22middle%22%20font-size%3D%227.2%22%20font-weight%3D%22800%22%20fill%3D%22%23fff%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3ESHIFT%3C%2Ftext%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M108.6%20176.5%20l1.6%20-2.6%20l1.6%202.6%20z%22%20fill%3D%22%23f2b01e%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-arm-l%22%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M60%20156%20Q40%20172%2036%20186%22%20stroke%3D%22%23c98a4b%22%20stroke-width%3D%2215%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M60%20154%20Q52%20158%2048%20166%22%20stroke%3D%22%237a1f3d%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M48%20166%20l-3%204%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.0%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%2235%22%20cy%3D%22188%22%20r%3D%228.5%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M64%20132%20Q100%20156%20136%20132%22%20stroke%3D%22%234a0f24%22%20stroke-width%3D%226%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-head%22%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-ear-l%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2244%22%20r%3D%2217%22%20fill%3D%22%23c98a4b%22%20%2F%3E%3Ccircle%20cx%3D%2251%22%20cy%3D%2246%22%20r%3D%229.5%22%20fill%3D%22%23d98c7c%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-ear-r%22%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2244%22%20r%3D%2217%22%20fill%3D%22%23c98a4b%22%20%2F%3E%3Ccircle%20cx%3D%22149%22%20cy%3D%2246%22%20r%3D%229.5%22%20fill%3D%22%23d98c7c%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M50%2050%20Q26%2052%2020%2068%20Q36%2064%2054%2062%20Z%22%20fill%3D%22%234a0f24%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%2286%22%20rx%3D%2258%22%20ry%3D%2252%22%20fill%3D%22%23c98a4b%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22100%22%20cy%3D%22106%22%20rx%3D%2231%22%20ry%3D%2223%22%20fill%3D%22%23ecc395%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M52%2058%20Q58%2020%20100%2019%20Q142%2020%20148%2058%20Q100%2044%2052%2058%20Z%22%20fill%3D%22%237a1f3d%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Crect%20x%3D%2285%22%20y%3D%2243%22%20width%3D%2230%22%20height%3D%228%22%20rx%3D%224%22%20fill%3D%22%23f2b01e%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cg%20fill%3D%22%234a0f24%22%3E%3Ccircle%20cx%3D%2291%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3Ccircle%20cx%3D%2297%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3Ccircle%20cx%3D%22103%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3Ccircle%20cx%3D%22109%22%20cy%3D%2247%22%20r%3D%221.1%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22r-brow%22%20d%3D%22M68%2066%20Q78%2060%2088%2065%22%20stroke%3D%22%23a96d36%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22r-brow%20r-brow-r%22%20d%3D%22M112%2065%20Q122%2060%20132%2066%22%20stroke%3D%22%23a96d36%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-eyes%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2278%22%20cy%3D%2282%22%20rx%3D%2211%22%20ry%3D%2213%22%20fill%3D%22%23fff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22122%22%20cy%3D%2282%22%20rx%3D%2211%22%20ry%3D%2213%22%20fill%3D%22%23fff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-pupils%22%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2278%22%20cy%3D%2283%22%20rx%3D%228.2%22%20ry%3D%229.6%22%20fill%3D%22%233b2314%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22122%22%20cy%3D%2283%22%20rx%3D%228.2%22%20ry%3D%229.6%22%20fill%3D%22%233b2314%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%2281%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23fff%22%20%2F%3E%3Ccircle%20cx%3D%22125%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23fff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%2275.5%22%20cy%3D%2287%22%20r%3D%221.3%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%20%2F%3E%3Ccircle%20cx%3D%22119.5%22%20cy%3D%2287%22%20r%3D%221.3%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2262%22%20cy%3D%22104%22%20rx%3D%229%22%20ry%3D%225.5%22%20fill%3D%22%23e98a7a%22%20opacity%3D%22.35%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%22138%22%20cy%3D%22104%22%20rx%3D%229%22%20ry%3D%225.5%22%20fill%3D%22%23e98a7a%22%20opacity%3D%22.35%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M91%2097%20Q100%2092%20109%2097%20Q107%20105%20100%20106%20Q93%20105%2091%2097%20Z%22%20fill%3D%22%233b2314%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cellipse%20cx%3D%2297%22%20cy%3D%2296.5%22%20rx%3D%223%22%20ry%3D%221.4%22%20fill%3D%22%23fff%22%20opacity%3D%22.35%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22r-mouth%20r-mouth-smile%22%20d%3D%22M88%20112%20Q100%20122%20112%20112%22%20stroke%3D%22%233b2314%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%3Cg%20stroke%3D%22%23a96d36%22%20stroke-width%3D%221%22%20opacity%3D%22.55%22%20stroke-linecap%3D%22round%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M74%20104%20L56%20100%22%20%2F%3E%3Cpath%20d%3D%22M74%20108%20L57%20110%22%20%2F%3E%3Cpath%20d%3D%22M126%20104%20L144%20100%22%20%2F%3E%3Cpath%20d%3D%22M126%20108%20L143%20110%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cg%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%22132%22%20r%3D%2210%22%20fill%3D%22%234a0f24%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%222.5%22%20%2F%3E%3Ccircle%20cx%3D%22136%22%20cy%3D%22132%22%20r%3D%2210%22%20fill%3D%22%234a0f24%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%222.5%22%20%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%3Cg%20class%3D%22r-arm-r%22%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M140%20154%20Q158%20138%20166%20116%22%20stroke%3D%22%23c98a4b%22%20stroke-width%3D%2215%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M140%20156%20Q148%20150%20152%20142%22%20stroke%3D%22%237a1f3d%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M150%20145%20L154%20139%22%20stroke%3D%22%23f2b01e%22%20stroke-width%3D%2217%22%20stroke-linecap%3D%22butt%22%20fill%3D%22none%22%20opacity%3D%220%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cg%20class%3D%22r-paw%22%3E%3Ccircle%20cx%3D%22167%22%20cy%3D%22112%22%20r%3D%229%22%20fill%3D%22%236b4426%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cg%20fill%3D%22%236b4426%22%3E%3Ccircle%20cx%3D%22161%22%20cy%3D%22104%22%20r%3D%223.4%22%20%2F%3E%3Ccircle%20cx%3D%22167%22%20cy%3D%22102%22%20r%3D%223.4%22%20%2F%3E%3Ccircle%20cx%3D%22173%22%20cy%3D%22104%22%20r%3D%223.4%22%20%2F%3E%3C%2Fg%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%0A%20%20%20%20%20%20%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E";
  const WHATSAPP = "https://wa.me/61489981622", PRIVACY = "https://dreamshift.net/terms-and-policies/";
  const FORM = "https://dreamshift.net/free-consultation/";
  const STARTERS = ["I apply but get no interviews", "I don't have local experience", "I don't have time to apply", "Show me prices"];
  const NUDGE_AFTER = 30_000;

  const memory = {};
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return memory[k] ?? null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch { memory[k] = v; } },
  };
  const id = () => crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));
  let session = store.get("remy-session");
  if (!session) store.set("remy-session", (session = id()));
  let log = [];
  try { log = JSON.parse(store.get("remy-log") || "[]"); } catch {}
  const params = new URLSearchParams(location.search);
  const meta = { page: location.href.split(/[?#]/)[0], source: params.get("utm_source"), medium: params.get("utm_medium"), campaign: params.get("utm_campaign") };

  const post = (path, data, extra = {}) =>
    fetch(API + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ session, ...meta, ...data }), ...extra });
  const track = (name) => post("/remy/event", { name }, { keepalive: true }).catch(() => {});

  // The form keeps its own tracking; these tags only say the visitor came from Remy and which chat it was.
  const formLink = (url) => {
    const u = new URL(url);
    for (const [k, v] of Object.entries({ utm_source: meta.source || "website", utm_medium: "chatbot", utm_campaign: "remy", utm_content: session })) u.searchParams.set(k, v);
    return u.href;
  };

  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in n && k !== "list" ? (n[k] = v) : n.setAttribute(k, v);
    n.append(...kids.flat().filter((k) => k !== null && k !== undefined));
    return n;
  };
  const link = (text, url, cls, event) =>
    el("a", { className: cls, href: event === "form_opened" ? formLink(url) : url, target: "_blank", rel: "noopener", onclick: () => event && track(event) }, text);

  // Bold and bullets only, built as elements so a reply can never inject HTML.
  const rich = (text) => {
    const inline = (s) => s.split(/(\*\*[^*]+\*\*)/).map((p) => (/^\*\*.+\*\*$/.test(p) ? el("strong", {}, p.slice(2, -2)) : p));
    const out = [];
    let list = null;
    for (const line of text.split("\n")) {
      const b = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
      if (b) { if (!list) out.push((list = el("ul"))); list.append(el("li", {}, inline(b[1]))); }
      else { list = null; if (line.trim()) out.push(el("p", {}, inline(line))); }
    }
    return out;
  };

  const row = (p) => el("div", { className: "row" }, el("div", {}, el("h3", {}, p.name), el("p", {}, p.fit)), el("b", {}, p.price));
  const plans = (p) => {
    if (!p.plans) return null;
    const price = el("b", {}), detail = el("p", { className: "small", "aria-live": "polite" });
    const buttons = p.plans.map((x, i) => el("button", { type: "button", onclick: () => pick(i) }, x.label));
    const pick = (i) => { price.textContent = p.plans[i].price; detail.textContent = p.plans[i].detail; buttons.forEach((b, n) => b.setAttribute("aria-pressed", n === i)); };
    pick(0);
    return { price, node: el("div", {}, el("div", { className: "seg" }, buttons), detail) };
  };
  const packageCard = (p) => {
    const plan = plans(p), r = row(p);
    if (plan) r.lastChild.replaceWith(plan.price);
    return el("section", { className: plan ? "card light" : "card" }, r, plan?.node);
  };
  const CARDS = {
    prices: (c) => [...c.packages.map(packageCard), el("button", { type: "button", className: "gold", onclick: () => send("Help me choose a package") }, "Help me choose")],
    package: (c) => [packageCard(c.package)],
    resources: (c) => c.items.map((i) => link([el("strong", {}, i.title), el("span", {}, i.text)], i.url, "card res", "resource_opened")),
    form: (c) => [el("section", { className: "card light" }, el("h3", {}, "Book your free call"), el("p", { className: "sub" }, "The first step takes about 1 minute."),
      el("ol", {}, el("li", {}, "Answer a few quick questions"), el("li", {}, "Watch two short videos"), el("li", {}, "Pick a time if we're a good fit")),
      link("Start the form", c.url, "gold", "form_opened"))],
    person: (c) => [link("Talk to our team on WhatsApp", c.url, "outline", "person_opened")],
  };
  const card = (c) => (CARDS[c?.type] ? CARDS[c.type](c) : []);

  const CSS = `
:host{all:initial}*{box-sizing:border-box;margin:0}
.root{position:fixed;right:20px;bottom:16px;z-index:2147483000;font:400 15px/1.55 Inter,system-ui,sans-serif;color:#24101a}
button,input,textarea{font:inherit;color:inherit}button,a{cursor:pointer;-webkit-tap-highlight-color:transparent}a{color:inherit;text-decoration:none}
h2,h3,.name{font-family:Poppins,Inter,system-ui,sans-serif;font-weight:600}
:focus-visible{outline:3px solid #f6b900;outline-offset:2px}.panel :focus-visible{outline-color:#411c30}.hero :focus-visible,.bar :focus-visible{outline-color:#f6b900}
.launch{display:flex;align-items:flex-end;gap:8px}.launch>button{border:0;background:none;padding:0;width:84px;height:101px}.launch img{width:100%;height:100%;display:block}
.nudge{position:relative;background:#fff;color:#24101a;border-radius:16px 16px 4px 16px;box-shadow:0 8px 28px rgba(36,16,26,.28);width:236px;margin-bottom:34px}
.nudge .open{border:0;background:none;text-align:left;padding:13px 40px 13px 16px;width:100%}.nudge .x{position:absolute;right:0;top:0;width:40px;height:40px;border:0;background:none;color:#6b5560}
.panel{width:400px;height:min(720px,calc(100dvh - 32px));background:#faf6f8;border-radius:24px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 24px 64px rgba(0,0,0,.55)}
[hidden]{display:none!important}
.hero{color:#fff;background:#411c30;position:relative;min-height:196px;padding:24px 170px 20px 24px;flex:none}.hero img{position:absolute;right:16px;bottom:-4px;width:146px;height:175px}
.hero h2{font-size:28px;line-height:34px}.hero em{font-style:normal;color:#f6b900}.hero p{margin-top:8px;color:#eadfe5}
.bar{color:#fff;background:#411c30;display:flex;align-items:center;gap:10px;padding:8px 4px 8px 14px;flex:none}.bar img{width:46px;height:38px}.bar .name{line-height:20px;font-size:16px}.bar .ai{font-size:12px;line-height:16px;color:#eadfe5}
.close{width:44px;height:44px;border:0;background:none;display:grid;place-items:center;flex:none;margin-left:auto}.hero .close{position:absolute;right:6px;top:6px;z-index:1}
.log{scrollbar-width:thin;scrollbar-color:#c9b3be transparent;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 16px;display:flex;flex-direction:column;gap:12px}
.me{align-self:flex-end;max-width:85%;background:#411c30;color:#fff;border-radius:16px 16px 4px 16px;padding:9px 14px;overflow-wrap:anywhere;white-space:pre-wrap}
.bot{display:flex;flex-direction:column;gap:8px;max-width:94%;overflow-wrap:anywhere}.bot ul{padding-left:20px}.bot li+li{margin-top:4px}.cards{display:flex;flex-direction:column;gap:10px}
.starters{display:flex;flex-direction:column;gap:10px}.starters h3{font-size:17px;font-weight:500;margin-bottom:4px}
.starters button,.outline{min-height:52px;padding:10px 16px;border:1px solid #c9b3be;border-radius:12px;background:#fff;text-align:left;font-weight:500;color:#24101a}.starters button:hover,.outline:hover,.res:hover{background:#f4eaef;border-color:#411c30}.outline{display:flex;align-items:center;justify-content:center}
.card{background:#fff;border:1px solid #e3d5dc;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:20px}.card h3{font-size:16px;line-height:24px}
.card.light{border-color:#411c30}.row{display:flex;justify-content:space-between;gap:12px}.row b{font:600 17px/24px Poppins,Inter,sans-serif;white-space:nowrap}.card ol{padding-left:20px;line-height:25px}
.res{gap:4px}.res strong{font:600 16px/24px Poppins,Inter,sans-serif;color:#411c30}.sub{margin-top:-8px;color:#6b5560}.small{margin-top:8px;font-size:13px;color:#6b5560}
.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#f1eaee;border-radius:12px;padding:4px}.seg button{min-height:44px;border:0;border-radius:9px;background:none;font-size:13px;font-weight:500}.seg button[aria-pressed=true]{background:#fff;box-shadow:0 1px 3px rgba(36,16,26,.2)}
.gold{min-height:50px;border:0;border-radius:12px;background:#f6b900;color:#24101a;font-weight:600;font-size:15px;display:flex;align-items:center;justify-content:center;text-align:center}.gold:hover{background:#ffc91f}
.dots{display:flex;gap:5px;padding:8px 0}.dots i{width:8px;height:8px;border-radius:50%;background:#8b6c7b;animation:b 1s infinite alternate}.dots i:nth-child(2){animation-delay:.2s}.dots i:nth-child(3){animation-delay:.4s}@keyframes b{to{opacity:.25}}
.cta{display:grid;grid-template-columns:1.25fr 1fr;gap:8px;padding:12px 16px 0;background:#fff;border-top:1px solid #e3d5dc;flex:none}.cta a{min-height:44px;font-size:14px;font-weight:600;padding:0 8px}.cta .outline{border-color:#411c30;color:#411c30}
form{display:flex;gap:8px;padding:10px 16px 6px;background:#fff}textarea{flex:1;min-width:0;height:50px;max-height:112px;resize:none;border:1px solid #8b6c7b;border-radius:12px;padding:13px 14px;font-size:16px;line-height:22px;background:#fff}textarea::placeholder{color:#6b5560;opacity:1}
.send{width:50px;height:50px;flex:none;padding:0}.foot{background:#fff;font-size:12px;line-height:17px;color:#6b5560;text-align:center;padding:2px 16px 12px}.foot a{text-decoration:underline}
@media(max-width:520px){.root.on{inset:0}.panel{width:100%;height:100dvh;border-radius:0}.launch>button{width:66px;height:79px}.nudge{width:200px;margin-bottom:22px}}
@media(prefers-reduced-motion:reduce){.dots i{animation:none}}`;
  const X = () => { const d = el("span"); d.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l10 10M14 4 4 14"/></svg>'; return d.firstChild; };
  const UP = () => { const d = el("span"); d.innerHTML = '<svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 15V3M4 8l5-5 5 5"/></svg>'; return d.firstChild; };

  let busy = false;
  const closeButton = () => el("button", { type: "button", className: "close", "aria-label": "Close chat", onclick: () => close() }, X());
  const hero = el("header", { className: "hero" }, closeButton(), el("h2", {}, "Hi, I'm ", el("em", {}, "Remy")),
    el("p", {}, "DreamShift's AI guide. I can find what's blocking your interviews and explain our packages."), el("img", { src: WAVE, alt: "" }));
  const bar = el("header", { className: "bar" }, el("img", { src: HEAD, alt: "" }), el("div", {}, el("div", { className: "name" }, "Remy"), el("div", { className: "ai" }, "AI guide at DreamShift")), closeButton());
  const cta = el("div", { className: "cta" }, link("Book a free call", FORM, "gold", "form_opened"), link("WhatsApp us", WHATSAPP, "outline", "person_opened"));
  const logNode = el("div", { className: "log", role: "log", "aria-live": "polite", tabIndex: 0, "aria-label": "Chat with Remy" });
  const input = el("textarea", { rows: 1, maxLength: 600, placeholder: "Ask me anything", "aria-label": "Message Remy" });
  const sendButton = el("button", { type: "submit", className: "gold send", "aria-label": "Send" }, UP());
  const form = el("form", {}, input, sendButton);
  const panel = el("section", { className: "panel", role: "dialog", "aria-label": "Chat with Remy, DreamShift's AI guide", hidden: true }, hero, bar, logNode, cta, form,
    el("p", { className: "foot" }, "Remy is AI and can make mistakes. Chats are saved to improve our help. ", link("Privacy", PRIVACY, "")));
  const nudge = el("div", { className: "nudge", hidden: true },
    el("button", { type: "button", className: "open", onclick: () => open() }, "No interviews yet? I can help you find out why."),
    el("button", { type: "button", className: "x", "aria-label": "Dismiss message", onclick: () => hideNudge() }, X()));
  const launchButton = el("button", { type: "button", "aria-label": "Chat with Remy, DreamShift's AI guide", onclick: () => open() }, el("img", { src: WAVE, alt: "" }));
  const launch = el("div", { className: "launch" }, nudge, launchButton);
  const root = el("div", { className: "root" }, panel, launch);

  const end = () => { logNode.scrollTop = logNode.scrollHeight; };
  const addMine = (t) => logNode.append(el("div", { className: "me" }, t));
  const addBot = (t, cards = []) => {
    const kids = cards.flatMap(card);
    const node = el("div", { className: "bot" }, rich(t), kids.length ? el("div", { className: "cards" }, kids) : null);
    logNode.append(node);
    return node;
  };
  const starters = () => el("div", { className: "starters" }, el("h3", {}, "What's going on with your job search?"),
    STARTERS.map((s) => el("button", { type: "button", onclick: () => send(s) }, s)));
  const draw = () => {
    hero.hidden = log.length > 0; bar.hidden = !log.length;
    logNode.replaceChildren();
    if (!log.length) return logNode.append(starters());
    for (const m of log) m.role === "user" ? addMine(m.content) : addBot(m.content, m.cards);
    end();
  };
  const save = () => store.set("remy-log", JSON.stringify((log = log.slice(-30))));
  const hideNudge = () => { nudge.hidden = true; store.set("remy-nudge", "1"); };

  async function send(value) {
    const t = String(value ?? "").trim().slice(0, 600);
    if (!t || busy) return;
    busy = true; sendButton.disabled = true;
    log.push({ role: "user", content: t }); save(); draw();
    const wait = el("div", { className: "dots", role: "status", "aria-label": "Remy is typing" }, el("i"), el("i"), el("i"));
    logNode.append(wait); end();
    let data;
    try {
      const res = await post("/remy/chat", { messages: log.slice(-16).map(({ role, content }) => ({ role, content })) }, { signal: AbortSignal.timeout(30_000) });
      data = await res.json();
      if (!data.reply) throw new Error("No reply");
    } catch {
      data = { reply: "Sorry, I couldn't connect just now. Please try again, or message our team.", cards: [{ type: "person", url: WHATSAPP }] };
    }
    wait.remove();
    log.push({ role: "assistant", content: data.reply, cards: data.cards || [] }); save();
    const node = addBot(data.reply, data.cards);
    logNode.scrollTop = Math.max(0, node.offsetTop - logNode.offsetTop - 70);
    busy = false; sendButton.disabled = false;
    if (!matchMedia("(pointer: coarse)").matches) input.focus();
  }
  function open() {
    hideNudge(); panel.hidden = false; launch.hidden = true; root.classList.add("on"); draw();
    if (!store.get("remy-opened")) { store.set("remy-opened", "1"); track("opened"); }
    (log.length ? input : logNode.querySelector("button") || input).focus({ preventScroll: true });
  }
  function close() { panel.hidden = true; launch.hidden = false; root.classList.remove("on"); launchButton.focus(); }

  form.onsubmit = (e) => { e.preventDefault(); const v = input.value; if (!busy && v.trim()) { input.value = ""; input.style.height = ""; send(v); } };
  input.oninput = () => { input.style.height = "50px"; input.style.height = Math.min(112, input.scrollHeight + 2) + "px"; };
  input.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } };
  root.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });

  const mount = () => {
    const host = el("div", { id: "remy-chat" });
    host.attachShadow({ mode: "open" }).append(el("style", {}, CSS), root);
    document.body.append(host);
    if (!store.get("remy-nudge")) setTimeout(() => { if (panel.hidden && !store.get("remy-nudge")) nudge.hidden = false; }, NUDGE_AFTER);
  };
  document.body ? mount() : document.addEventListener("DOMContentLoaded", mount, { once: true });
  window.Remy = { open, close, send: (t) => { open(); send(t); } };
})();
