import { importShared } from './__federation_fn_import-0dQhw-m0.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CiViA1EJ.js';
import { r as reactDomExports } from './index-C2Rc-i75.js';

var client = {};

var m = reactDomExports;
{
  client.createRoot = m.createRoot;
  client.hydrateRoot = m.hydrateRoot;
}

const React = await importShared('react');
const App = () => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-black text-white p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl", children: "Browse App - Standalone Mode" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 mt-4", children: "This app exposes BrowsePage and MovieDetailPage via Module Federation." })
  ] });
};
client.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
