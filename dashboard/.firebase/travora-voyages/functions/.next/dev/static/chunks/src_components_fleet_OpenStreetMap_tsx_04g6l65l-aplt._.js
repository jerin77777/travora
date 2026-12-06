(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/fleet/OpenStreetMap.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OpenStreetMap",
    ()=>OpenStreetMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$leaflet$40$1$2e$9$2e$4$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/leaflet@1.9.4/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function OpenStreetMap({ center = [
    48.1351,
    11.582
], zoom = 11, markers = [], polyline = [], height = '340px', onMarkerClick }) {
    _s();
    const mapContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mapInstanceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const layerGroupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMap.useEffect": ()=>{
            if (!mapContainerRef.current || mapInstanceRef.current) return;
            const map = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$leaflet$40$1$2e$9$2e$4$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map(mapContainerRef.current, {
                center,
                zoom,
                zoomControl: true
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$leaflet$40$1$2e$9$2e$4$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors',
                maxZoom: 19
            }).addTo(map);
            const layerGroup = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$leaflet$40$1$2e$9$2e$4$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].layerGroup().addTo(map);
            mapInstanceRef.current = map;
            layerGroupRef.current = layerGroup;
            return ({
                "OpenStreetMap.useEffect": ()=>{
                    map.remove();
                    mapInstanceRef.current = null;
                    layerGroupRef.current = null;
                }
            })["OpenStreetMap.useEffect"];
        }
    }["OpenStreetMap.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMap.useEffect": ()=>{
            const map = mapInstanceRef.current;
            const layerGroup = layerGroupRef.current;
            if (!map || !layerGroup) return;
            layerGroup.clearLayers();
            if (polyline.length > 1) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$leaflet$40$1$2e$9$2e$4$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].polyline(polyline, {
                    color: '#047857',
                    weight: 4,
                    opacity: 0.85,
                    dashArray: '6 4'
                }).addTo(layerGroup);
            }
            markers.forEach({
                "OpenStreetMap.useEffect": (m)=>{
                    const color = m.status === 'On Tour' ? '#2563eb' : m.status === 'In service' ? '#d97706' : m.status === 'Unavailable' ? '#dc2626' : '#047857';
                    const icon = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$leaflet$40$1$2e$9$2e$4$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].divIcon({
                        className: 'travora-map-marker',
                        html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></div>`,
                        iconSize: [
                            16,
                            16
                        ],
                        iconAnchor: [
                            8,
                            8
                        ]
                    });
                    const marker = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$leaflet$40$1$2e$9$2e$4$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].marker([
                        m.lat,
                        m.lng
                    ], {
                        icon
                    }).addTo(layerGroup);
                    marker.bindPopup(`<div style="font-family:sans-serif;min-width:140px;">
          <strong style="font-size:13px;">${m.label}</strong>
          ${m.sublabel ? `<div style="font-size:11px;color:#64748b;margin-top:2px;">${m.sublabel}</div>` : ''}
        </div>`);
                    if (onMarkerClick) {
                        marker.on('click', {
                            "OpenStreetMap.useEffect": ()=>onMarkerClick(m.id)
                        }["OpenStreetMap.useEffect"]);
                    }
                }
            }["OpenStreetMap.useEffect"]);
            if (markers.length === 1) {
                map.setView([
                    markers[0].lat,
                    markers[0].lng
                ], zoom);
            }
        }
    }["OpenStreetMap.useEffect"], [
        markers,
        polyline,
        zoom,
        onMarkerClick
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: mapContainerRef,
        style: {
            height,
            width: '100%'
        },
        className: "overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
    }, void 0, false, {
        fileName: "[project]/src/components/fleet/OpenStreetMap.tsx",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
_s(OpenStreetMap, "3xlqrv7AqLrb6jzmA+gM1Al95sw=");
_c = OpenStreetMap;
var _c;
__turbopack_context__.k.register(_c, "OpenStreetMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/fleet/OpenStreetMap.tsx [app-client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/fleet/OpenStreetMap.tsx [app-client] (ecmascript)"));
})]);

//# sourceMappingURL=src_components_fleet_OpenStreetMap_tsx_04g6l65l-aplt._.js.map