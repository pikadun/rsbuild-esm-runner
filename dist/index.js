import esm_pkg from "esm-pkg";
// The require scope
var __webpack_require__ = {};

// webpack/runtime/define_property_getters
(() => {
__webpack_require__.d = (exports, definition) => {
	for(var key in definition) {
        if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
            Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
        }
    }
};
})();
// webpack/runtime/has_own_property
(() => {
__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
})();
var __webpack_exports__ = {};

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ src)
});

;// CONCATENATED MODULE: external "esm-pkg"

;// CONCATENATED MODULE: ./src/index.ts

// 如果 asModule 有 bug，hello 会是 { default: [Function], name: 'esm-pkg' }
// 而不是 [Function hello]
console.log('typeof hello:', typeof esm_pkg);
console.log('hello:', esm_pkg);
/* export default */ const src = ({
    result: typeof esm_pkg === 'function' ? esm_pkg() : `BUG: hello is ${typeof esm_pkg}`
});

var __webpack_exports__default = __webpack_exports__.A;
export { __webpack_exports__default as default };
