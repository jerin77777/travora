(()=>{"use strict";module.exports=["[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/button/useButton.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useButton",
    ()=>$ac4318a9c075bb9f$export$ea18c227d4417cc3
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/filterDOMProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusable.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$usePress$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/usePress.mjs [app-ssr] (ecmascript)");
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $ac4318a9c075bb9f$export$ea18c227d4417cc3(props, ref) {
    let { elementType: elementType = 'button', isDisabled: isDisabled, onPress: onPress, onPressStart: onPressStart, onPressEnd: onPressEnd, onPressUp: onPressUp, onPressChange: onPressChange, preventFocusOnPress: preventFocusOnPress, allowFocusWhenDisabled: allowFocusWhenDisabled, onClick: onClick, href: href, target: target, rel: rel, type: type = 'button' } = props;
    let additionalProps;
    if (elementType === 'button') additionalProps = {
        type: type,
        disabled: isDisabled,
        form: props.form,
        formAction: props.formAction,
        formEncType: props.formEncType,
        formMethod: props.formMethod,
        formNoValidate: props.formNoValidate,
        formTarget: props.formTarget,
        name: props.name,
        value: props.value
    };
    else additionalProps = {
        role: 'button',
        href: elementType === 'a' && !isDisabled ? href : undefined,
        target: elementType === 'a' ? target : undefined,
        type: elementType === 'input' ? type : undefined,
        disabled: elementType === 'input' ? isDisabled : undefined,
        'aria-disabled': !isDisabled || elementType === 'input' ? undefined : isDisabled,
        rel: elementType === 'a' ? rel : undefined
    };
    let { pressProps: pressProps, isPressed: isPressed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$usePress$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePress"])({
        onPressStart: onPressStart,
        onPressEnd: onPressEnd,
        onPressChange: onPressChange,
        onPress: onPress,
        onPressUp: onPressUp,
        onClick: onClick,
        isDisabled: isDisabled,
        preventFocusOnPress: preventFocusOnPress,
        ref: ref
    });
    let { focusableProps: focusableProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocusable"])(props, ref);
    if (allowFocusWhenDisabled) focusableProps.tabIndex = isDisabled ? -1 : focusableProps.tabIndex;
    let buttonProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(focusableProps, pressProps, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["filterDOMProps"])(props, {
        labelable: true
    }));
    return {
        isPressed: isPressed,
        buttonProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(additionalProps, buttonProps, {
            'aria-haspopup': props['aria-haspopup'],
            'aria-expanded': props['aria-expanded'],
            'aria-controls': props['aria-controls'],
            'aria-pressed': props['aria-pressed'],
            'aria-current': props['aria-current'],
            'aria-disabled': props['aria-disabled']
        })
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/checkbox/useCheckbox.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useCheckbox",
    ()=>$dde212bea465bd23$export$e375f10ce42261c5
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$toggle$2f$useToggle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/toggle/useToggle.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $dde212bea465bd23$export$e375f10ce42261c5(props, state, inputRef) {
    let { labelProps: labelProps, inputProps: inputProps, descriptionProps: descriptionProps, errorMessageProps: errorMessageProps, isSelected: isSelected, isPressed: isPressed, isDisabled: isDisabled, isReadOnly: isReadOnly, isInvalid: isInvalid, validationErrors: validationErrors, validationDetails: validationDetails } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$toggle$2f$useToggle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useToggle"])(props, state, inputRef);
    let { isIndeterminate: isIndeterminate } = props;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // indeterminate is a property, but it can only be set via javascript
        // https://css-tricks.com/indeterminate-checkboxes/
        if (inputRef.current) inputRef.current.indeterminate = !!isIndeterminate;
    });
    return {
        labelProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(labelProps, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
                // Prevent label from being focused when mouse down on it.
                // Note, this does not prevent the input from being focused in the `click` event.
                onMouseDown: (e)=>e.preventDefault()
            }), [])),
        inputProps: inputProps,
        descriptionProps: descriptionProps,
        errorMessageProps: errorMessageProps,
        isSelected: isSelected,
        isPressed: isPressed,
        isDisabled: isDisabled,
        isReadOnly: isReadOnly,
        isInvalid: isInvalid,
        validationErrors: validationErrors,
        validationDetails: validationDetails
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/checkbox/useCheckboxGroup.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useCheckboxGroup",
    ()=>$d11d85ad4808f162$export$49ff6f28c54f1cbe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$checkbox$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/checkbox/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/filterDOMProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$label$2f$useField$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/label/useField.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusWithin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs [app-ssr] (ecmascript)");
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $d11d85ad4808f162$export$49ff6f28c54f1cbe(props, state) {
    let { isDisabled: isDisabled, name: name, form: form, validationBehavior: validationBehavior = 'aria' } = props;
    let { isInvalid: isInvalid, validationErrors: validationErrors, validationDetails: validationDetails } = state.displayValidation;
    let { labelProps: labelProps, fieldProps: fieldProps, descriptionProps: descriptionProps, errorMessageProps: errorMessageProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$label$2f$useField$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useField"])({
        ...props,
        // Checkbox group is not an HTML input element so it
        // shouldn't be labeled by a <label> element.
        labelElementType: 'span',
        isInvalid: isInvalid,
        errorMessage: props.errorMessage || validationErrors
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$checkbox$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checkboxGroupData"]).set(state, {
        name: name,
        form: form,
        descriptionId: descriptionProps.id,
        errorMessageId: errorMessageProps.id,
        validationBehavior: validationBehavior
    });
    let domProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["filterDOMProps"])(props, {
        labelable: true
    });
    let { focusWithinProps: focusWithinProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusWithin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocusWithin"])({
        onBlurWithin: props.onBlur,
        onFocusWithin: props.onFocus,
        onFocusWithinChange: props.onFocusChange
    });
    return {
        groupProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(domProps, {
            role: 'group',
            'aria-disabled': isDisabled || undefined,
            ...fieldProps,
            ...focusWithinProps
        }),
        labelProps: labelProps,
        descriptionProps: descriptionProps,
        errorMessageProps: errorMessageProps,
        isInvalid: isInvalid,
        validationErrors: validationErrors,
        validationDetails: validationDetails
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/checkbox/useCheckboxGroupItem.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useCheckboxGroupItem",
    ()=>$55cfc34eef47e1ca$export$353b32fc6898d37d
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$checkbox$2f$useCheckbox$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/checkbox/useCheckbox.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$checkbox$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/checkbox/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$form$2f$useFormValidationState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/form/useFormValidationState.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$toggle$2f$useToggleState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/toggle/useToggleState.mjs [app-ssr] (ecmascript)");
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $55cfc34eef47e1ca$export$353b32fc6898d37d(props, state, inputRef) {
    const toggleState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$toggle$2f$useToggleState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useToggleState"])({
        isReadOnly: props.isReadOnly || state.isReadOnly,
        isSelected: state.isSelected(props.value),
        defaultSelected: state.defaultValue.includes(props.value),
        onChange (isSelected) {
            if (isSelected) state.addValue(props.value);
            else state.removeValue(props.value);
            if (props.onChange) props.onChange(isSelected);
        }
    });
    let { name: name, form: form, descriptionId: descriptionId, errorMessageId: errorMessageId, validationBehavior: validationBehavior } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$checkbox$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checkboxGroupData"]).get(state);
    validationBehavior = props.validationBehavior ?? validationBehavior;
    // Local validation for this checkbox.
    let { realtimeValidation: realtimeValidation } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$form$2f$useFormValidationState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFormValidationState"])({
        ...props,
        value: toggleState.isSelected,
        // Server validation is handled at the group level.
        name: undefined,
        validationBehavior: 'aria'
    });
    // Update the checkbox group state when realtime validation changes.
    let nativeValidation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$form$2f$useFormValidationState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_VALIDATION_RESULT"]));
    let updateValidation = ()=>{
        state.setInvalid(props.value, realtimeValidation.isInvalid ? realtimeValidation : nativeValidation.current);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(updateValidation);
    // Combine group and checkbox level validation.
    let combinedRealtimeValidation = state.realtimeValidation.isInvalid ? state.realtimeValidation : realtimeValidation;
    let displayValidation = validationBehavior === 'native' ? state.displayValidation : combinedRealtimeValidation;
    let res = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$checkbox$2f$useCheckbox$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCheckbox"])({
        ...props,
        isReadOnly: props.isReadOnly || state.isReadOnly,
        isDisabled: props.isDisabled || state.isDisabled,
        name: props.name || name,
        form: props.form || form,
        isRequired: props.isRequired ?? state.isRequired,
        validationBehavior: validationBehavior,
        [(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$form$2f$useFormValidationState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["privateValidationStateProp"])]: {
            realtimeValidation: combinedRealtimeValidation,
            displayValidation: displayValidation,
            resetValidation: state.resetValidation,
            commitValidation: state.commitValidation,
            updateValidation (v) {
                nativeValidation.current = v;
                updateValidation();
            }
        }
    }, toggleState, inputRef);
    return {
        ...res,
        inputProps: {
            ...res.inputProps,
            'aria-describedby': [
                res.inputProps['aria-describedby'],
                state.isInvalid ? errorMessageId : null,
                descriptionId
            ].filter(Boolean).join(' ') || undefined
        }
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/checkbox/utils.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "checkboxGroupData",
    ()=>$0fffd24394d22962$export$ec98120685d4f57d
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $0fffd24394d22962$export$ec98120685d4f57d = new WeakMap();
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/collections/Hidden.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Hidden",
    ()=>$d7f64c32b702fe2c$export$8dc98ba7eadeaa56,
    "HiddenContext",
    ()=>$d7f64c32b702fe2c$export$94b6d0abf7d33e8c,
    "createHideableComponent",
    ()=>$d7f64c32b702fe2c$export$86427a43e3e48ebb,
    "useIsHidden",
    ()=>$d7f64c32b702fe2c$export$b5d7cc18bb8d2b59
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
/*
 * Copyright 2024 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // React doesn't understand the <template> element, which doesn't have children like a normal element.
// It will throw an error during hydration when it expects the firstChild to contain content rendered
// on the server, when in reality, the browser will have placed this inside the `content` document fragment.
// This monkey patches the firstChild property for our special hidden template elements to work around this error.
// does the same for appendChild/removeChild/insertBefore as per the issue below
// See https://github.com/facebook/react/issues/19932
if (typeof HTMLTemplateElement !== 'undefined') {
    Object.defineProperty(HTMLTemplateElement.prototype, 'firstChild', {
        configurable: true,
        enumerable: true,
        get: function() {
            return this.content.firstChild;
        }
    });
    Object.defineProperty(HTMLTemplateElement.prototype, 'appendChild', {
        configurable: true,
        enumerable: true,
        value: function(node) {
            return this.content.appendChild(node);
        }
    });
    Object.defineProperty(HTMLTemplateElement.prototype, 'removeChild', {
        configurable: true,
        enumerable: true,
        value: function(node) {
            return this.content.removeChild(node);
        }
    });
    Object.defineProperty(HTMLTemplateElement.prototype, 'insertBefore', {
        configurable: true,
        enumerable: true,
        value: function(node, child) {
            return this.content.insertBefore(node, child);
        }
    });
}
const $d7f64c32b702fe2c$export$94b6d0abf7d33e8c = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(false);
function $d7f64c32b702fe2c$export$8dc98ba7eadeaa56(props) {
    let isHidden = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($d7f64c32b702fe2c$export$94b6d0abf7d33e8c);
    if (isHidden) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).Fragment, null, props.children);
    let children = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($d7f64c32b702fe2c$export$94b6d0abf7d33e8c.Provider, {
        value: true
    }, props.children);
    // In SSR, portals are not supported by React. Instead, always render into a <template>
    // element, which the browser will never display to the user. In addition, the
    // content is not part of the accessible DOM tree, so it won't affect ids or other accessibility attributes.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement("template", null, children);
}
function $d7f64c32b702fe2c$export$86427a43e3e48ebb(fn) {
    let Wrapper = (props, ref)=>{
        let isHidden = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($d7f64c32b702fe2c$export$94b6d0abf7d33e8c);
        if (isHidden) return null;
        // oxlint-disable-next-line react/react-compiler
        return fn(props, ref);
    };
    // @ts-ignore - for react dev tools
    Wrapper.displayName = fn.displayName || fn.name;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(Wrapper);
}
function $d7f64c32b702fe2c$export$b5d7cc18bb8d2b59() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($d7f64c32b702fe2c$export$94b6d0abf7d33e8c);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/focus/useFocusRing.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useFocusRing",
    ()=>$0c4a58759813079a$export$4e328f61c538687f
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocus.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusWithin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
function $0c4a58759813079a$export$4e328f61c538687f(props = {}) {
    let { autoFocus: autoFocus = false, isTextInput: isTextInput, within: within } = props;
    let state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        isFocused: false,
        isFocusVisible: autoFocus || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isFocusVisible"])()
    });
    let [isFocused, setFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    let [isFocusVisibleState, setFocusVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>state.current.isFocused && state.current.isFocusVisible);
    let updateState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>setFocusVisible(state.current.isFocused && state.current.isFocusVisible), []);
    let onFocusChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((isFocused)=>{
        state.current.isFocused = isFocused;
        state.current.isFocusVisible = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isFocusVisible"])();
        setFocused(isFocused);
        updateState();
    }, [
        updateState
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocusVisibleListener"])((isFocusVisible)=>{
        state.current.isFocusVisible = isFocusVisible;
        updateState();
    }, [
        isTextInput,
        isFocused
    ], {
        enabled: isFocused,
        isTextInput: isTextInput
    });
    let { focusProps: focusProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocus"])({
        isDisabled: within,
        onFocusChange: onFocusChange
    });
    let { focusWithinProps: focusWithinProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusWithin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocusWithin"])({
        isDisabled: !within,
        onFocusWithinChange: onFocusChange
    });
    return {
        isFocused: isFocused,
        isFocusVisible: isFocusVisibleState,
        focusProps: within ? focusWithinProps : focusProps
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/form/useFormValidation.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useFormValidation",
    ()=>$860f7da480e22816$export$b8473d3665f3a75a
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useEffectEvent.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
;
/*
 * Copyright 2023 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $860f7da480e22816$export$b8473d3665f3a75a(props, state, ref) {
    let { validationBehavior: validationBehavior, focus: focus } = props;
    // This is a useLayoutEffect so that it runs before the useEffect in useFormValidationState, which commits the validation change.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        if (validationBehavior === 'native' && ref?.current && 'setCustomValidity' in ref.current && !ref.current.disabled) {
            let errorMessage = state.realtimeValidation.isInvalid ? state.realtimeValidation.validationErrors.join(' ') || 'Invalid value.' : '';
            ref.current.setCustomValidity(errorMessage);
            // Prevent default tooltip for validation message.
            // https://bugzilla.mozilla.org/show_bug.cgi?id=605277
            if (!ref.current.hasAttribute('title')) ref.current.title = '';
            if (!state.realtimeValidation.isInvalid) state.updateValidation($860f7da480e22816$var$getNativeValidity(ref.current));
        }
    });
    let isIgnoredReset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    let onReset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffectEvent"])(()=>{
        if (!isIgnoredReset.current) state.resetValidation();
    });
    let onInvalid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffectEvent"])((e)=>{
        // Only commit validation if we are not already displaying one.
        // This avoids clearing server errors that the user didn't actually fix.
        if (!state.displayValidation.isInvalid) state.commitValidation();
        // Auto focus the first invalid input in a form, unless the error already had its default prevented.
        let form = ref?.current?.form;
        if (!e.defaultPrevented && ref && form && $860f7da480e22816$var$getFirstInvalidInput(form) === ref.current) {
            if (focus) focus();
            else ref.current?.focus();
            // Always show focus ring.
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setInteractionModality"])('keyboard');
        }
        // Prevent default browser error UI from appearing.
        e.preventDefault();
    });
    let onChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffectEvent"])(()=>{
        state.commitValidation();
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let input = ref?.current;
        if (!input) return;
        let form = input.form;
        let reset = form?.reset;
        if (form) // validation errors that are returned by server actions.
        // To do this, we ignore programmatic form resets that occur outside a user event.
        // This is best-effort. There may be false positives, e.g. setTimeout.
        // oxlint-disable-next-line react/react-compiler
        form.reset = ()=>{
            // React uses MessageChannel for scheduling, so ignore 'message' events.
            isIgnoredReset.current = !window.event || window.event.type === 'message' && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(window.event) instanceof MessagePort;
            reset?.call(form);
            isIgnoredReset.current = false;
        };
        // 'change' and 'reset' do not compose across shadow DOM boundaries, but these listeners are
        // intentionally scoped to this specific input/form element (not a global target), so shadow
        // root propagation does not apply here.
        input.addEventListener('invalid', onInvalid);
        // oxlint-disable-next-line rsp-rules/no-non-composing-event-listener
        input.addEventListener('change', onChange);
        // oxlint-disable-next-line rsp-rules/no-non-composing-event-listener
        form?.addEventListener('reset', onReset);
        return ()=>{
            input.removeEventListener('invalid', onInvalid);
            input.removeEventListener('change', onChange);
            form?.removeEventListener('reset', onReset);
            if (form) form.reset = reset;
        };
    }, [
        ref,
        validationBehavior
    ]);
}
function $860f7da480e22816$var$getValidity(input) {
    // The native ValidityState object is live, meaning each property is a getter that returns the current state.
    // We need to create a snapshot of the validity state at the time this function is called to avoid unpredictable React renders.
    let validity = input.validity;
    return {
        badInput: validity.badInput,
        customError: validity.customError,
        patternMismatch: validity.patternMismatch,
        rangeOverflow: validity.rangeOverflow,
        rangeUnderflow: validity.rangeUnderflow,
        stepMismatch: validity.stepMismatch,
        tooLong: validity.tooLong,
        tooShort: validity.tooShort,
        typeMismatch: validity.typeMismatch,
        valueMissing: validity.valueMissing,
        valid: validity.valid
    };
}
function $860f7da480e22816$var$getNativeValidity(input) {
    return {
        isInvalid: !input.validity.valid,
        validationDetails: $860f7da480e22816$var$getValidity(input),
        validationErrors: input.validationMessage ? [
            input.validationMessage
        ] : []
    };
}
function $860f7da480e22816$var$getFirstInvalidInput(form) {
    for(let i = 0; i < form.elements.length; i++){
        let element = form.elements[i];
        if (element.validity?.valid === false) return element;
    }
    return null;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/I18nProvider.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "I18nProvider",
    ()=>$2eb8e6d23f3d0cb0$export$a54013f0d02a8f82,
    "useLocale",
    ()=>$2eb8e6d23f3d0cb0$export$43bb16f9c6d9e3f7
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$useDefaultLocale$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/useDefaultLocale.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $2eb8e6d23f3d0cb0$var$I18nContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createContext(null);
/**
 * Internal component that handles the case when locale is provided.
 */ function $2eb8e6d23f3d0cb0$var$I18nProviderWithLocale(props) {
    let { locale: locale, children: children } = props;
    let value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).useMemo(()=>({
            locale: locale,
            direction: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRTL"])(locale) ? 'rtl' : 'ltr'
        }), [
        locale
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($2eb8e6d23f3d0cb0$var$I18nContext.Provider, {
        value: value
    }, children);
}
/**
 * Internal component that handles the case when no locale is provided.
 */ function $2eb8e6d23f3d0cb0$var$I18nProviderWithDefaultLocale(props) {
    let { children: children } = props;
    let defaultLocale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$useDefaultLocale$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDefaultLocale"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($2eb8e6d23f3d0cb0$var$I18nContext.Provider, {
        value: defaultLocale
    }, children);
}
function $2eb8e6d23f3d0cb0$export$a54013f0d02a8f82(props) {
    let { locale: locale, children: children } = props;
    // Conditionally render different components to avoid calling useDefaultLocale.
    // This is necessary because useDefaultLocale triggers a re-render.
    if (locale) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($2eb8e6d23f3d0cb0$var$I18nProviderWithLocale, {
        locale: locale,
        children: children
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($2eb8e6d23f3d0cb0$var$I18nProviderWithDefaultLocale, {
        children: children
    });
}
function $2eb8e6d23f3d0cb0$export$43bb16f9c6d9e3f7() {
    let defaultLocale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$useDefaultLocale$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDefaultLocale"])();
    let context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($2eb8e6d23f3d0cb0$var$I18nContext);
    return context || defaultLocale;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/useDefaultLocale.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getDefaultLocale",
    ()=>$520a025cdb0d710d$export$f09106e7c6677ec5,
    "useDefaultLocale",
    ()=>$520a025cdb0d710d$export$188ec29ebc2bdc3a
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$ssr$2f$SSRProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/ssr/SSRProvider.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Locale passed from server by PackageLocalizationProvider.
const $520a025cdb0d710d$var$localeSymbol = Symbol.for('react-aria.i18n.locale');
function $520a025cdb0d710d$export$f09106e7c6677ec5() {
    let locale = ("TURBOPACK compile-time value", "undefined") !== 'undefined' && window[$520a025cdb0d710d$var$localeSymbol] || // @ts-ignore
    typeof navigator !== 'undefined' && (navigator.language || navigator.userLanguage) || 'en-US';
    try {
        Intl.DateTimeFormat.supportedLocalesOf([
            locale
        ]);
    } catch  {
        locale = 'en-US';
    }
    return {
        locale: locale,
        direction: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRTL"])(locale) ? 'rtl' : 'ltr'
    };
}
let $520a025cdb0d710d$var$currentLocale = $520a025cdb0d710d$export$f09106e7c6677ec5();
let $520a025cdb0d710d$var$listeners = new Set();
function $520a025cdb0d710d$var$updateLocale() {
    $520a025cdb0d710d$var$currentLocale = $520a025cdb0d710d$export$f09106e7c6677ec5();
    for (let listener of $520a025cdb0d710d$var$listeners)listener($520a025cdb0d710d$var$currentLocale);
}
function $520a025cdb0d710d$export$188ec29ebc2bdc3a() {
    let isSSR = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$ssr$2f$SSRProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useIsSSR"])();
    let [defaultLocale, setDefaultLocale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])($520a025cdb0d710d$var$currentLocale);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ($520a025cdb0d710d$var$listeners.size === 0) window.addEventListener('languagechange', $520a025cdb0d710d$var$updateLocale);
        $520a025cdb0d710d$var$listeners.add(setDefaultLocale);
        return ()=>{
            $520a025cdb0d710d$var$listeners.delete(setDefaultLocale);
            if ($520a025cdb0d710d$var$listeners.size === 0) window.removeEventListener('languagechange', $520a025cdb0d710d$var$updateLocale);
        };
    }, []);
    // We cannot determine the browser's language on the server, so default to
    // en-US. This will be updated after hydration on the client to the correct value.
    if (isSSR) {
        let locale = ("TURBOPACK compile-time value", "undefined") !== 'undefined' && window[$520a025cdb0d710d$var$localeSymbol];
        return {
            locale: locale || 'en-US',
            direction: 'ltr'
        };
    }
    return defaultLocale;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/useNumberFormatter.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useNumberFormatter",
    ()=>$bd90acf18e792be6$export$b7a616150fdb9f44
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$I18nProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/I18nProvider.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$internationalized$2b$number$40$3$2e$6$2e$9$2f$node_modules$2f40$internationalized$2f$number$2f$dist$2f$private$2f$NumberFormatter$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@internationalized+number@3.6.9/node_modules/@internationalized/number/dist/private/NumberFormatter.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $bd90acf18e792be6$export$b7a616150fdb9f44(options = {}) {
    let { locale: locale } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$I18nProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLocale"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>new (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$internationalized$2b$number$40$3$2e$6$2e$9$2f$node_modules$2f40$internationalized$2f$number$2f$dist$2f$private$2f$NumberFormatter$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NumberFormatter"])(locale, options), [
        locale,
        options
    ]);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/utils.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isRTL",
    ()=>$d805ff57cab8bee2$export$702d680b21cbd764
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // https://en.wikipedia.org/wiki/Right-to-left
const $d805ff57cab8bee2$var$RTL_SCRIPTS = new Set([
    'Arab',
    'Syrc',
    'Samr',
    'Mand',
    'Thaa',
    'Mend',
    'Nkoo',
    'Adlm',
    'Rohg',
    'Hebr'
]);
const $d805ff57cab8bee2$var$RTL_LANGS = new Set([
    'ae',
    'ar',
    'arc',
    'bcc',
    'bqi',
    'ckb',
    'dv',
    'fa',
    'glk',
    'he',
    'ku',
    'mzn',
    'nqo',
    'pnb',
    'ps',
    'sd',
    'ug',
    'ur',
    'yi'
]);
function $d805ff57cab8bee2$export$702d680b21cbd764(localeString) {
    // If the Intl.Locale API is available, use it to get the locale's text direction.
    if (Intl.Locale) {
        let locale = new Intl.Locale(localeString).maximize();
        // Use the text info object to get the direction if possible.
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTextInfo
        let textInfo = typeof locale.getTextInfo === 'function' ? locale.getTextInfo() : locale.textInfo;
        if (textInfo) return textInfo.direction === 'rtl';
        // Fallback: guess using the script.
        // This is more accurate than guessing by language, since languages can be written in multiple scripts.
        if (locale.script) return $d805ff57cab8bee2$var$RTL_SCRIPTS.has(locale.script);
    }
    // If not, just guess by the language (first part of the locale)
    let lang = localeString.split('-')[0];
    return $d805ff57cab8bee2$var$RTL_LANGS.has(lang);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/context.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PressResponderContext",
    ()=>$24f9a20f226ad820$export$5165eccb35aaadb5
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $24f9a20f226ad820$export$5165eccb35aaadb5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createContext({
    register: ()=>{}
});
$24f9a20f226ad820$export$5165eccb35aaadb5.displayName = 'PressResponderContext';
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/createEventHandler.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createEventHandler",
    ()=>$8dba16319206abb6$export$48d1ea6320830260
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $8dba16319206abb6$export$48d1ea6320830260(handler) {
    if (!handler) return undefined;
    return (e)=>{
        let shouldStopPropagation = true;
        let event = {
            ...e,
            preventDefault () {
                e.preventDefault();
            },
            isDefaultPrevented () {
                return e.isDefaultPrevented();
            },
            stopPropagation () {
                if (shouldStopPropagation && ("TURBOPACK compile-time value", "development") !== 'production') console.error('stopPropagation is now the default behavior for events in React Spectrum. You can use continuePropagation() to revert this behavior.');
                else shouldStopPropagation = true;
            },
            continuePropagation () {
                shouldStopPropagation = false;
                // nested createEventHandler might have set continue propagation so we should continue
                // propagation on wrappers
                if (typeof e.continuePropagation === 'function') e.continuePropagation();
            },
            isPropagationStopped () {
                return shouldStopPropagation;
            }
        };
        handler(event);
        // nested createEventHandler calls may already have stopped propagation
        if (shouldStopPropagation && !(typeof e.isPropagationStopped === 'function' && e.isPropagationStopped())) e.stopPropagation();
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/createKeyboardShortcutHandler.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "canonicalKeyboardShortcut",
    ()=>$cbf729ad7eb217b0$export$6cfa2ace150c84a5,
    "createKeyboardShortcutHandler",
    ()=>$cbf729ad7eb217b0$export$2fd1fc8039383ae1,
    "keyboardEventToCanonicalShortcut",
    ()=>$cbf729ad7eb217b0$export$786304bda41dd69f,
    "modifierSetFromEvent",
    ()=>$cbf729ad7eb217b0$export$bf26c410e1f8fe6d,
    "modifierSetFromParsed",
    ()=>$cbf729ad7eb217b0$export$9932402e211e7315,
    "parseKeyboardShortcut",
    ()=>$cbf729ad7eb217b0$export$d636f01a2eaffd51
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/platform.mjs [app-ssr] (ecmascript)");
;
/*
 * Copyright 2025 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ /** Modifier names in shortcut strings (case-insensitive). Order in the string does not matter. */ const $cbf729ad7eb217b0$var$MODIFIER_NAMES = new Set([
    'shift',
    'alt',
    'control',
    'meta',
    'mod' // OS dependent - Cmd on Mac, Control on Windows/Linux
]);
/** Canonical modifier order for stable keys (sorted, fixed order). */ const $cbf729ad7eb217b0$var$CANONICAL_MODIFIER_ORDER = [
    'Alt',
    'Control',
    'Meta',
    'Shift'
];
function $cbf729ad7eb217b0$export$9932402e211e7315(parsed) {
    let set = new Set();
    if (parsed.alt) set.add('Alt');
    if (parsed.shift) set.add('Shift');
    if (parsed.ctrl) set.add('Control');
    if (parsed.meta) set.add('Meta');
    if (parsed.mod) set.add((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMac"])() ? 'Meta' : 'Control');
    return set;
}
function $cbf729ad7eb217b0$export$bf26c410e1f8fe6d(e) {
    let set = new Set();
    if (e.altKey) set.add('Alt');
    if (e.ctrlKey) set.add('Control');
    if (e.metaKey) set.add('Meta');
    if (e.shiftKey) set.add('Shift');
    return set;
}
function $cbf729ad7eb217b0$var$sortedModifierTokens(set) {
    return $cbf729ad7eb217b0$var$CANONICAL_MODIFIER_ORDER.filter((name)=>set.has(name));
}
function $cbf729ad7eb217b0$export$d636f01a2eaffd51(spec) {
    let parts = spec.split('+').reduce((prev, part)=>{
        let lower = part.toLowerCase();
        if ($cbf729ad7eb217b0$var$MODIFIER_NAMES.has(lower)) {
            if (lower === 'shift') prev.shift = true;
            else if (lower === 'alt') prev.alt = true;
            else if (lower === 'control') prev.ctrl = true;
            else if (lower === 'meta') prev.meta = true;
            else if (lower === 'mod') prev.mod = true;
        } else prev.key = part;
        return prev;
    }, {
        shift: false,
        alt: false,
        ctrl: false,
        meta: false,
        mod: false,
        key: ''
    });
    if (parts.key === '') throw new Error(`Invalid keyboard shortcut: "${spec}". Must include exactly one non-modifier key (e.g. "a", "Enter", "ArrowDown"). Combine any of Shift, Alt, Ctrl, Meta, and Mod.`);
    return parts;
}
function $cbf729ad7eb217b0$var$normalizeEventKey(key) {
    return key.toLowerCase();
}
/** Short aliases for common keys (shortcut side, before match). */ const $cbf729ad7eb217b0$var$KEY_ALIASES = {
    space: ' ',
    esc: 'escape',
    del: 'delete',
    ins: 'insert',
    left: 'arrowleft',
    right: 'arrowright',
    up: 'arrowup',
    down: 'arrowdown',
    pageup: 'pageup',
    pagedown: 'pagedown'
};
/** Canonical key segment (lowercase); aliases like `down` → `arrowdown`. */ function $cbf729ad7eb217b0$var$canonicalKeyFromSpecKey(specKey) {
    let k = $cbf729ad7eb217b0$var$normalizeEventKey(specKey);
    let aliased = $cbf729ad7eb217b0$var$KEY_ALIASES[k];
    return aliased != null ? aliased : k;
}
function $cbf729ad7eb217b0$export$6cfa2ace150c84a5(parsed) {
    let mods = $cbf729ad7eb217b0$var$sortedModifierTokens($cbf729ad7eb217b0$export$9932402e211e7315(parsed));
    let key = $cbf729ad7eb217b0$var$canonicalKeyFromSpecKey(parsed.key);
    return mods.length > 0 ? `${mods.join('+')}+${key}` : key;
}
function $cbf729ad7eb217b0$export$786304bda41dd69f(e) {
    let mods = $cbf729ad7eb217b0$var$sortedModifierTokens($cbf729ad7eb217b0$export$bf26c410e1f8fe6d(e));
    let key = $cbf729ad7eb217b0$var$normalizeEventKey(e.key);
    let prefix = mods.length > 0 ? `${mods.join('+')}+` : '';
    return prefix + key;
}
function $cbf729ad7eb217b0$export$2fd1fc8039383ae1(bindings) {
    let map = new Map();
    for (let [spec, action] of Object.entries(bindings)){
        let parsed = $cbf729ad7eb217b0$export$d636f01a2eaffd51(spec);
        map.set($cbf729ad7eb217b0$export$6cfa2ace150c84a5(parsed), action);
    }
    return (e)=>{
        let canonical = $cbf729ad7eb217b0$export$786304bda41dd69f(e);
        let action = map.get(canonical);
        let result = action?.(e);
        if (result === undefined && action !== undefined) result = {
            shouldContinuePropagation: false,
            shouldPreventDefault: true
        };
        else if (typeof result === 'boolean') result = {
            shouldContinuePropagation: !result,
            shouldPreventDefault: result
        };
        if (result?.shouldPreventDefault) e.preventDefault();
        if (!action || result?.shouldContinuePropagation) e.continuePropagation();
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/focusSafely.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "focusSafely",
    ()=>$f192c2f16961cbe0$export$80f3e147d781571c
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$runAfterTransition$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/runAfterTransition.mjs [app-ssr] (ecmascript)");
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the 'License');
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an 'AS IS' BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $f192c2f16961cbe0$export$80f3e147d781571c(element) {
    if (!element.isConnected) return;
    // If the user is interacting with a virtual cursor, e.g. screen reader, then
    // wait until after any animated transitions that are currently occurring on
    // the page before shifting focus. This avoids issues with VoiceOver on iOS
    // causing the page to scroll when moving focus if the element is transitioning
    // from off the screen.
    const ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(element);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getInteractionModality"])() === 'virtual') {
        let lastFocusedElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])(ownerDocument);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$runAfterTransition$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["runAfterTransition"])(()=>{
            const activeElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])(ownerDocument);
            // If focus did not move or focus was lost to the body, and the element is still in the document, focus it.
            if ((activeElement === lastFocusedElement || activeElement === ownerDocument.body) && element.isConnected) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["focusWithoutScrolling"])(element);
        });
    } else (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["focusWithoutScrolling"])(element);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/textSelection.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "disableTextSelection",
    ()=>$cbf007e418543821$export$16a4697467175487,
    "restoreTextSelection",
    ()=>$cbf007e418543821$export$b0d6fa1ab32e3295
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/platform.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$runAfterTransition$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/runAfterTransition.mjs [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Note that state only matters here for iOS. Non-iOS gets user-select: none applied to the target element
// rather than at the document level so we just need to apply/remove user-select: none for each pressed element individually
let $cbf007e418543821$var$state = 'default';
let $cbf007e418543821$var$savedUserSelect = '';
let $cbf007e418543821$var$modifiedElementMap = new WeakMap();
function $cbf007e418543821$export$16a4697467175487(target) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isIOS"])() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWebKit"])()) {
        if ($cbf007e418543821$var$state === 'default') {
            const documentObject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(target);
            $cbf007e418543821$var$savedUserSelect = documentObject.documentElement.style.webkitUserSelect;
            documentObject.documentElement.style.webkitUserSelect = 'none';
        }
        $cbf007e418543821$var$state = 'disabled';
    } else if (target instanceof HTMLElement || target instanceof SVGElement) {
        // If not iOS, store the target's original user-select and change to user-select: none
        // Ignore state since it doesn't apply for non iOS
        let property = 'userSelect' in target.style ? 'userSelect' : 'webkitUserSelect';
        $cbf007e418543821$var$modifiedElementMap.set(target, target.style[property]);
        target.style[property] = 'none';
    }
}
function $cbf007e418543821$export$b0d6fa1ab32e3295(target) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isIOS"])() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWebKit"])()) {
        // If the state is already default, there's nothing to do.
        // If it is restoring, then there's no need to queue a second restore.
        if ($cbf007e418543821$var$state !== 'disabled') return;
        $cbf007e418543821$var$state = 'restoring';
        // There appears to be a delay on iOS where selection still might occur
        // after pointer up, so wait a bit before removing user-select.
        setTimeout(()=>{
            // Wait for any CSS transitions to complete so we don't recompute style
            // for the whole page in the middle of the animation and cause jank.
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$runAfterTransition$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["runAfterTransition"])(()=>{
                // Avoid race conditions
                if ($cbf007e418543821$var$state === 'restoring') {
                    const documentObject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(target);
                    if (documentObject.documentElement.style.webkitUserSelect === 'none') documentObject.documentElement.style.webkitUserSelect = $cbf007e418543821$var$savedUserSelect || '';
                    $cbf007e418543821$var$savedUserSelect = '';
                    $cbf007e418543821$var$state = 'default';
                }
            });
        }, 300);
    } else if (target instanceof HTMLElement || target instanceof SVGElement) // Ignore state since it doesn't apply for non iOS
    {
        if (target && $cbf007e418543821$var$modifiedElementMap.has(target)) {
            let targetOldUserSelect = $cbf007e418543821$var$modifiedElementMap.get(target);
            let property = 'userSelect' in target.style ? 'userSelect' : 'webkitUserSelect';
            if (target.style[property] === 'none') target.style[property] = targetOldUserSelect;
            if (target.getAttribute('style') === '') target.removeAttribute('style');
            $cbf007e418543821$var$modifiedElementMap.delete(target);
        }
    }
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocus.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useFocus",
    ()=>$1e74c67db218ce67$export$f8168d8dd8fd66e6
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Portions of the code in this file are based on code from react.
// Original licensing for the following can be found in the
// NOTICE file in the root directory of this source tree.
// See https://github.com/facebook/react/tree/cc7c1aece46a6b69b41958d731e0fd27c94bfc6c/packages/react-interactions
function $1e74c67db218ce67$export$f8168d8dd8fd66e6(props) {
    let { isDisabled: isDisabled, onFocus: onFocusProp, onBlur: onBlurProp, onFocusChange: onFocusChange } = props;
    const onBlur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e) === e.currentTarget) {
            if (onBlurProp) onBlurProp(e);
            if (onFocusChange) onFocusChange(false);
            return true;
        }
    }, [
        onBlurProp,
        onFocusChange
    ]);
    const onSyntheticFocus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyntheticBlurEvent"])(onBlur);
    const onFocus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        // Double check that document.activeElement actually matches e.target in case a previously chained
        // focus handler already moved focus somewhere else.
        let eventTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
        const ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(eventTarget);
        const activeElement = ownerDocument ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])(ownerDocument) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])();
        if (eventTarget === e.currentTarget && eventTarget === activeElement) {
            if (onFocusProp) onFocusProp(e);
            if (onFocusChange) onFocusChange(true);
            onSyntheticFocus(e);
        }
    }, [
        onFocusChange,
        onFocusProp,
        onSyntheticFocus
    ]);
    return {
        focusProps: {
            onFocus: !isDisabled && (onFocusProp || onFocusChange || onBlurProp) ? onFocus : undefined,
            onBlur: !isDisabled && (onBlurProp || onFocusChange) ? onBlur : undefined
        }
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addWindowFocusTracking",
    ()=>$8f5a2122b0992be3$export$2f1888112f558a7d,
    "changeHandlers",
    ()=>$8f5a2122b0992be3$export$901e90a13c50a14e,
    "getInteractionModality",
    ()=>$8f5a2122b0992be3$export$630ff653c5ada6a9,
    "getPointerType",
    ()=>$8f5a2122b0992be3$export$887a228355cf7d95,
    "hasSetupGlobalListeners",
    ()=>$8f5a2122b0992be3$export$d90243b58daecda7,
    "isFocusVisible",
    ()=>$8f5a2122b0992be3$export$b9b3dfddab17db27,
    "setInteractionModality",
    ()=>$8f5a2122b0992be3$export$8397ddfc504fdb9a,
    "useFocusVisible",
    ()=>$8f5a2122b0992be3$export$ffd9e5021c1fb2d6,
    "useFocusVisibleListener",
    ()=>$8f5a2122b0992be3$export$ec71b4b83ac08ec3,
    "useInteractionModality",
    ()=>$8f5a2122b0992be3$export$98e20ec92f614cfe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/platform.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isVirtualEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$openLink$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/openLink.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$ssr$2f$SSRProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/ssr/SSRProvider.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Portions of the code in this file are based on code from react.
// Original licensing for the following can be found in the
// NOTICE file in the root directory of this source tree.
// See https://github.com/facebook/react/tree/cc7c1aece46a6b69b41958d731e0fd27c94bfc6c/packages/react-interactions
let $8f5a2122b0992be3$var$currentModality = null;
let $8f5a2122b0992be3$var$currentPointerType = 'keyboard';
const $8f5a2122b0992be3$export$901e90a13c50a14e = new Set();
let $8f5a2122b0992be3$export$d90243b58daecda7 = new Map(); // We use a map here to support setting event listeners across multiple document objects.
let $8f5a2122b0992be3$var$hasEventBeforeFocus = false;
let $8f5a2122b0992be3$var$hasBlurredWindowRecently = false;
// Only Tab or Esc keys will make focus visible on text input elements
const $8f5a2122b0992be3$var$FOCUS_VISIBLE_INPUT_KEYS = {
    Tab: true,
    Escape: true
};
function $8f5a2122b0992be3$var$triggerChangeHandlers(modality, e) {
    for (let handler of $8f5a2122b0992be3$export$901e90a13c50a14e)handler(modality, e);
}
/**
 * Helper function to determine if a KeyboardEvent is unmodified and could make keyboard focus
 * styles visible.
 */ function $8f5a2122b0992be3$var$isValidKey(e) {
    // Control and Shift keys trigger when navigating back to the tab with keyboard.
    return !(e.metaKey || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMac"])() && e.altKey || e.ctrlKey || e.key === 'Control' || e.key === 'Shift' || e.key === 'Meta');
}
function $8f5a2122b0992be3$var$handleKeyboardEvent(e) {
    $8f5a2122b0992be3$var$hasEventBeforeFocus = true;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$openLink$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["openLink"]).isOpening && $8f5a2122b0992be3$var$isValidKey(e)) {
        $8f5a2122b0992be3$var$currentModality = 'keyboard';
        $8f5a2122b0992be3$var$currentPointerType = 'keyboard';
        $8f5a2122b0992be3$var$triggerChangeHandlers('keyboard', e);
    }
}
function $8f5a2122b0992be3$var$handlePointerEvent(e) {
    $8f5a2122b0992be3$var$currentModality = 'pointer';
    $8f5a2122b0992be3$var$currentPointerType = 'pointerType' in e ? e.pointerType : 'mouse';
    if (e.type === 'mousedown' || e.type === 'pointerdown') {
        $8f5a2122b0992be3$var$hasEventBeforeFocus = true;
        $8f5a2122b0992be3$var$triggerChangeHandlers('pointer', e);
    }
}
function $8f5a2122b0992be3$var$handleClickEvent(e) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$openLink$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["openLink"]).isOpening && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isVirtualEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isVirtualClick"])(e)) {
        $8f5a2122b0992be3$var$hasEventBeforeFocus = true;
        $8f5a2122b0992be3$var$currentModality = 'virtual';
        $8f5a2122b0992be3$var$currentPointerType = 'virtual';
    }
}
function $8f5a2122b0992be3$var$handleFocusEvent(e) {
    if (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ignoreFocusEvent"]) return;
    let target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
    let ownerWindow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(target);
    let ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(target);
    // When the window regains focus, the browser restores focus to the element that was focused
    // before, firing a focus event the user did not initiate. handleWindowBlur sets
    // hasBlurredWindowRecently so restored focus doesn't switch to virtual modality below, but
    // Safari fires the window/element focus pair twice when returning to a tab or app and the first
    // element focus event clears the flag, so re-arm it whenever the window itself is focused.
    // Like handleWindowBlur, this intentionally doesn't check isTrusted.
    if (target === ownerWindow) {
        $8f5a2122b0992be3$var$hasBlurredWindowRecently = true;
        return;
    }
    // Firefox fires two extra focus events when the user first clicks into an iframe:
    // first on the window, then on the document. We ignore these events so they don't
    // cause keyboard focus rings to appear.
    if (target === ownerDocument || !e.isTrusted) return;
    // If a focus event occurs without a preceding keyboard or pointer event, switch to virtual modality.
    // This occurs, for example, when navigating a form with the next/previous buttons on iOS.
    if (!$8f5a2122b0992be3$var$hasEventBeforeFocus && !$8f5a2122b0992be3$var$hasBlurredWindowRecently) {
        $8f5a2122b0992be3$var$currentModality = 'virtual';
        $8f5a2122b0992be3$var$currentPointerType = 'virtual';
        $8f5a2122b0992be3$var$triggerChangeHandlers('virtual', e);
    }
    $8f5a2122b0992be3$var$hasEventBeforeFocus = false;
    $8f5a2122b0992be3$var$hasBlurredWindowRecently = false;
}
function $8f5a2122b0992be3$var$handleWindowBlur() {
    if (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ignoreFocusEvent"]) return;
    // When the window is blurred, reset state. This is necessary when tabbing out of the window,
    // for example, since a subsequent focus event won't be fired.
    $8f5a2122b0992be3$var$hasEventBeforeFocus = false;
    $8f5a2122b0992be3$var$hasBlurredWindowRecently = true;
}
function $8f5a2122b0992be3$var$handleInvalidEvent(e) {
    let startingActiveElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)));
    queueMicrotask(()=>{
        // If focus was moved to a different element after the form became invalid,
        // then it was likely a forms library that moved focus to the first invalid field.
        // In this case, we want to set the modality to keyboard.
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) !== startingActiveElement) $8f5a2122b0992be3$export$8397ddfc504fdb9a('keyboard');
    });
}
/**
 * Setup global event listeners to control when keyboard focus style should be visible.
 */ function $8f5a2122b0992be3$var$setupGlobalFocusEvents(element) {
    // eslint-disable-next-line no-restricted-globals
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
    const windowObject = undefined;
    const documentObject = undefined;
    // Programmatic focus() calls shouldn't affect the current input modality.
    // However, we need to detect other cases when a focus event occurs without
    // a preceding user event (e.g. screen reader focus). Overriding the focus
    // method on HTMLElement.prototype is a bit hacky, but works.
    // defineProperty (not assignment) so this works even if `focus` is currently
    // a getter-only accessor — e.g. when @testing-library/user-event's setup()
    // has instrumented it. Plain assignment throws in that case.
    let focus;
}
const $8f5a2122b0992be3$var$tearDownWindowFocusTracking = (element, loadListener)=>{
    const windowObject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(element);
    const documentObject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(element);
    if (loadListener) documentObject.removeEventListener('DOMContentLoaded', loadListener);
    if (!$8f5a2122b0992be3$export$d90243b58daecda7.has(windowObject)) return;
    Reflect.defineProperty(windowObject.HTMLElement.prototype, 'focus', {
        configurable: true,
        writable: true,
        value: $8f5a2122b0992be3$export$d90243b58daecda7.get(windowObject).focus
    });
    documentObject.removeEventListener('keydown', $8f5a2122b0992be3$var$handleKeyboardEvent, true);
    documentObject.removeEventListener('keyup', $8f5a2122b0992be3$var$handleKeyboardEvent, true);
    documentObject.removeEventListener('click', $8f5a2122b0992be3$var$handleClickEvent, true);
    documentObject.removeEventListener('invalid', $8f5a2122b0992be3$var$handleInvalidEvent, true);
    windowObject.removeEventListener('focus', $8f5a2122b0992be3$var$handleFocusEvent, true);
    windowObject.removeEventListener('blur', $8f5a2122b0992be3$var$handleWindowBlur, false);
    if (typeof PointerEvent !== 'undefined') {
        documentObject.removeEventListener('pointerdown', $8f5a2122b0992be3$var$handlePointerEvent, true);
        documentObject.removeEventListener('pointermove', $8f5a2122b0992be3$var$handlePointerEvent, true);
        documentObject.removeEventListener('pointerup', $8f5a2122b0992be3$var$handlePointerEvent, true);
    } else if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    $8f5a2122b0992be3$export$d90243b58daecda7.delete(windowObject);
};
function $8f5a2122b0992be3$export$2f1888112f558a7d(element) {
    const documentObject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(element);
    let loadListener;
    if (documentObject.readyState !== 'loading') $8f5a2122b0992be3$var$setupGlobalFocusEvents(element);
    else {
        loadListener = ()=>{
            $8f5a2122b0992be3$var$setupGlobalFocusEvents(element);
        };
        documentObject.addEventListener('DOMContentLoaded', loadListener);
    }
    return ()=>$8f5a2122b0992be3$var$tearDownWindowFocusTracking(element, loadListener);
}
// Server-side rendering does not have the document object defined
// eslint-disable-next-line no-restricted-globals
if (typeof document !== 'undefined') $8f5a2122b0992be3$export$2f1888112f558a7d();
function $8f5a2122b0992be3$export$b9b3dfddab17db27() {
    return $8f5a2122b0992be3$var$currentModality !== 'pointer';
}
function $8f5a2122b0992be3$export$630ff653c5ada6a9() {
    return $8f5a2122b0992be3$var$currentModality;
}
function $8f5a2122b0992be3$export$8397ddfc504fdb9a(modality) {
    $8f5a2122b0992be3$var$currentModality = modality;
    $8f5a2122b0992be3$var$currentPointerType = modality === 'pointer' ? 'mouse' : modality;
    $8f5a2122b0992be3$var$triggerChangeHandlers(modality, null);
}
function $8f5a2122b0992be3$export$887a228355cf7d95() {
    return $8f5a2122b0992be3$var$currentPointerType;
}
function $8f5a2122b0992be3$export$98e20ec92f614cfe() {
    $8f5a2122b0992be3$var$setupGlobalFocusEvents();
    let [modality, setModality] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])($8f5a2122b0992be3$var$currentModality);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let handler = ()=>{
            setModality($8f5a2122b0992be3$var$currentModality);
        };
        $8f5a2122b0992be3$export$901e90a13c50a14e.add(handler);
        return ()=>{
            $8f5a2122b0992be3$export$901e90a13c50a14e.delete(handler);
        };
    }, []);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$ssr$2f$SSRProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useIsSSR"])() ? null : modality;
}
const $8f5a2122b0992be3$var$nonTextInputTypes = new Set([
    'checkbox',
    'radio',
    'range',
    'color',
    'file',
    'image',
    'button',
    'submit',
    'reset'
]);
/**
 * If this is attached to text input component, return if the event is a focus event (Tab/Escape
 * keys pressed) so that focus visible style can be properly set.
 */ function $8f5a2122b0992be3$var$isKeyboardFocusEvent(isTextInput, modality, e) {
    let eventTarget = e ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e) : undefined;
    let ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(eventTarget);
    let ownerWindow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(eventTarget);
    const IHTMLInputElement = typeof ownerWindow !== 'undefined' ? ownerWindow.HTMLInputElement : HTMLInputElement;
    const IHTMLTextAreaElement = typeof ownerWindow !== 'undefined' ? ownerWindow.HTMLTextAreaElement : HTMLTextAreaElement;
    const IHTMLElement = typeof ownerWindow !== 'undefined' ? ownerWindow.HTMLElement : HTMLElement;
    const IKeyboardEvent = typeof ownerWindow !== 'undefined' ? ownerWindow.KeyboardEvent : KeyboardEvent;
    // For keyboard events that occur on a non-input element that will move focus into input element (aka ArrowLeft going from Datepicker button to the main input group)
    // we need to rely on the user passing isTextInput into here. This way we can skip toggling focus visiblity for said input element
    let activeElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])(ownerDocument);
    isTextInput = isTextInput || activeElement instanceof IHTMLInputElement && !$8f5a2122b0992be3$var$nonTextInputTypes.has(activeElement.type) || activeElement instanceof IHTMLTextAreaElement || activeElement instanceof IHTMLElement && activeElement.isContentEditable;
    return !(isTextInput && modality === 'keyboard' && e instanceof IKeyboardEvent && !$8f5a2122b0992be3$var$FOCUS_VISIBLE_INPUT_KEYS[e.key]);
}
function $8f5a2122b0992be3$export$ffd9e5021c1fb2d6(props = {}) {
    let { isTextInput: isTextInput, autoFocus: autoFocus } = props;
    let [isFocusVisibleState, setFocusVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(autoFocus || $8f5a2122b0992be3$export$b9b3dfddab17db27());
    $8f5a2122b0992be3$export$ec71b4b83ac08ec3((isFocusVisible)=>{
        setFocusVisible(isFocusVisible);
    }, [
        isTextInput
    ], {
        isTextInput: isTextInput
    });
    return {
        isFocusVisible: isFocusVisibleState
    };
}
function $8f5a2122b0992be3$export$ec71b4b83ac08ec3(fn, deps, opts) {
    $8f5a2122b0992be3$var$setupGlobalFocusEvents();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (opts?.enabled === false) return;
        let handler = (modality, e)=>{
            // We want to early return for any keyboard events that occur inside text inputs EXCEPT for Tab and Escape
            if (!$8f5a2122b0992be3$var$isKeyboardFocusEvent(!!opts?.isTextInput, modality, e)) return;
            fn($8f5a2122b0992be3$export$b9b3dfddab17db27());
        };
        $8f5a2122b0992be3$export$901e90a13c50a14e.add(handler);
        return ()=>{
            $8f5a2122b0992be3$export$901e90a13c50a14e.delete(handler);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useFocusWithin",
    ()=>$2c9edc598a03d523$export$420e68273165f4ec
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useGlobalListeners$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Portions of the code in this file are based on code from react.
// Original licensing for the following can be found in the
// NOTICE file in the root directory of this source tree.
// See https://github.com/facebook/react/tree/cc7c1aece46a6b69b41958d731e0fd27c94bfc6c/packages/react-interactions
function $2c9edc598a03d523$export$420e68273165f4ec(props) {
    let { isDisabled: isDisabled, onBlurWithin: onBlurWithin, onFocusWithin: onFocusWithin, onFocusWithinChange: onFocusWithinChange } = props;
    let state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        isFocusWithin: false
    });
    let { addGlobalListener: addGlobalListener, removeAllGlobalListeners: removeAllGlobalListeners } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useGlobalListeners$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGlobalListeners"])();
    let onBlur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        // Ignore events bubbling through portals.
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) return;
        // We don't want to trigger onBlurWithin and then immediately onFocusWithin again
        // when moving focus inside the element. Only trigger if the currentTarget doesn't
        // include the relatedTarget (where focus is moving).
        if (state.current.isFocusWithin && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, e.relatedTarget)) {
            state.current.isFocusWithin = false;
            removeAllGlobalListeners();
            if (onBlurWithin) onBlurWithin(e);
            if (onFocusWithinChange) onFocusWithinChange(false);
        }
    }, [
        onBlurWithin,
        onFocusWithinChange,
        state,
        removeAllGlobalListeners
    ]);
    let onSyntheticFocus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyntheticBlurEvent"])(onBlur);
    let onFocus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        // Ignore events bubbling through portals.
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) return;
        // Double check that document.activeElement actually matches e.target in case a previously chained
        // focus handler already moved focus somewhere else.
        let eventTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
        const ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(eventTarget);
        const activeElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])(ownerDocument);
        if (!state.current.isFocusWithin && activeElement === eventTarget) {
            if (onFocusWithin) onFocusWithin(e);
            if (onFocusWithinChange) onFocusWithinChange(true);
            state.current.isFocusWithin = true;
            onSyntheticFocus(e);
            // Browsers don't fire blur events when elements are removed from the DOM.
            // However, if a focus event occurs outside the element we're tracking, we
            // can manually fire onBlur.
            let currentTarget = e.currentTarget;
            addGlobalListener(ownerDocument, 'focus', (e)=>{
                let eventTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
                if (state.current.isFocusWithin && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(currentTarget, eventTarget)) {
                    let nativeEvent = new ownerDocument.defaultView.FocusEvent('blur', {
                        relatedTarget: eventTarget
                    });
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setEventTarget"])(nativeEvent, currentTarget);
                    let event = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createSyntheticEvent"])(nativeEvent);
                    onBlur(event);
                }
            }, {
                capture: true
            });
        }
    }, [
        onFocusWithin,
        onFocusWithinChange,
        onSyntheticFocus,
        addGlobalListener,
        onBlur
    ]);
    if (isDisabled) return {
        focusWithinProps: {
            // These cannot be null, that would conflict in mergeProps
            onFocus: undefined,
            onBlur: undefined
        }
    };
    return {
        focusWithinProps: {
            onFocus: onFocus,
            onBlur: onBlur
        }
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusable.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Focusable",
    ()=>$d1116acdf220c2da$export$35a3bebf7ef2d934,
    "FocusableContext",
    ()=>$d1116acdf220c2da$export$f9762fab77588ecb,
    "FocusableProvider",
    ()=>$d1116acdf220c2da$export$13f3202a3e5ddd5,
    "useFocusable",
    ()=>$d1116acdf220c2da$export$4c014de7c8940b4c
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$focusSafely$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/focusSafely.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isFocusable.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeRefs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeRefs.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocus.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useKeyboard$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useKeyboard.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useObjectRef$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useObjectRef.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useSyncRef$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useSyncRef.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ let $d1116acdf220c2da$export$f9762fab77588ecb = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createContext(null);
function $d1116acdf220c2da$var$useFocusableContext(ref) {
    let context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($d1116acdf220c2da$export$f9762fab77588ecb) || {};
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useSyncRef$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncRef"])(context, ref);
    // eslint-disable-next-line
    let { ref: _, ...otherProps } = context;
    return otherProps;
}
const $d1116acdf220c2da$export$13f3202a3e5ddd5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).forwardRef(function FocusableProvider(props, ref) {
    let { children: children, ...otherProps } = props;
    let objRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useObjectRef$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useObjectRef"])(ref);
    let context = {
        ...otherProps,
        ref: objRef
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($d1116acdf220c2da$export$f9762fab77588ecb.Provider, {
        value: context
    }, children);
});
function $d1116acdf220c2da$export$4c014de7c8940b4c(props, domRef) {
    let { focusProps: focusProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocus"])(props);
    let { keyboardProps: keyboardProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useKeyboard$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useKeyboard"])(props);
    let interactions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(focusProps, keyboardProps);
    let domProps = $d1116acdf220c2da$var$useFocusableContext(domRef);
    let interactionProps = props.isDisabled ? {} : domProps;
    let autoFocusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(props.autoFocus);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (autoFocusRef.current && domRef.current) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$focusSafely$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["focusSafely"])(domRef.current);
        autoFocusRef.current = false;
    }, [
        domRef
    ]);
    // Always set a tabIndex so that Safari allows focusing native buttons and inputs.
    let tabIndex = props.excludeFromTabOrder ? -1 : 0;
    if (props.isDisabled) tabIndex = undefined;
    return {
        focusableProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])({
            ...interactions,
            tabIndex: tabIndex
        }, interactionProps)
    };
}
const $d1116acdf220c2da$export$35a3bebf7ef2d934 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ children: children, ...props }, ref)=>{
    ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useObjectRef$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useObjectRef"])(ref);
    let { focusableProps: focusableProps } = $d1116acdf220c2da$export$4c014de7c8940b4c(props, ref);
    let child = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).Children.only(children);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let el = ref.current;
        if (!el || !(el instanceof (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(el).Element)) {
            console.error('<Focusable> child must forward its ref to a DOM element.');
            return;
        }
        if (!props.isDisabled && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isFocusable"])(el, {
            skipVisibilityCheck: true
        })) {
            console.warn('<Focusable> child must be focusable. Please ensure the tabIndex prop is passed through.');
            return;
        }
        if (el.localName !== 'button' && el.localName !== 'input' && el.localName !== 'select' && el.localName !== 'textarea' && el.localName !== 'a' && el.localName !== 'area' && el.localName !== 'summary' && el.localName !== 'img' && el.localName !== 'svg') {
            let role = el.getAttribute('role');
            if (!role) console.warn('<Focusable> child must have an interactive ARIA role.');
            else if (role !== 'application' && role !== 'button' && role !== 'checkbox' && role !== 'combobox' && role !== 'gridcell' && role !== 'link' && role !== 'menuitem' && role !== 'menuitemcheckbox' && role !== 'menuitemradio' && role !== 'option' && role !== 'radio' && role !== 'searchbox' && role !== 'separator' && role !== 'slider' && role !== 'spinbutton' && role !== 'switch' && role !== 'tab' && role !== 'tabpanel' && role !== 'textbox' && role !== 'treeitem' && // aria-describedby is also announced on these roles
            role !== 'img' && role !== 'meter' && role !== 'progressbar') console.warn(`<Focusable> child must have an interactive ARIA role. Got "${role}".`);
        }
    }, [
        ref,
        props.isDisabled
    ]);
    // @ts-ignore
    let childRef = parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).version, 10) < 19 ? child.ref : child.props.ref;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).cloneElement(child, {
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(focusableProps, child.props),
        // @ts-ignore
        // oxlint-disable-next-line react/react-compiler
        ref: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeRefs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeRefs"])(childRef, ref)
    });
});
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useHover.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useHover",
    ()=>$e969f22b6713ca4a$export$ae780daf29e6d456
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useGlobalListeners$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Portions of the code in this file are based on code from react.
// Original licensing for the following can be found in the
// NOTICE file in the root directory of this source tree.
// See https://github.com/facebook/react/tree/cc7c1aece46a6b69b41958d731e0fd27c94bfc6c/packages/react-interactions
// iOS fires onPointerEnter twice: once with pointerType="touch" and again with pointerType="mouse".
// We want to ignore these emulated events so they do not trigger hover behavior.
// See https://bugs.webkit.org/show_bug.cgi?id=214609.
let $e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents = false;
let $e969f22b6713ca4a$var$hoverCount = 0;
function $e969f22b6713ca4a$var$setGlobalIgnoreEmulatedMouseEvents() {
    $e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents = true;
    // Clear globalIgnoreEmulatedMouseEvents after a short timeout. iOS fires onPointerEnter
    // with pointerType="mouse" immediately after onPointerUp and before onFocus. On other
    // devices that don't have this quirk, we don't want to ignore a mouse hover sometime in
    // the distant future because a user previously touched the element.
    setTimeout(()=>{
        $e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents = false;
    }, 500);
}
function $e969f22b6713ca4a$var$handleGlobalPointerEvent(e) {
    if (e.pointerType === 'touch') $e969f22b6713ca4a$var$setGlobalIgnoreEmulatedMouseEvents();
}
function $e969f22b6713ca4a$var$setupGlobalTouchEvents() {
    let ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(null);
    if (typeof ownerDocument === 'undefined') return;
    if ($e969f22b6713ca4a$var$hoverCount === 0) {
        if (typeof PointerEvent !== 'undefined') ownerDocument.addEventListener('pointerup', $e969f22b6713ca4a$var$handleGlobalPointerEvent);
        else if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }
    $e969f22b6713ca4a$var$hoverCount++;
    return ()=>{
        $e969f22b6713ca4a$var$hoverCount--;
        if ($e969f22b6713ca4a$var$hoverCount > 0) return;
        if (typeof PointerEvent !== 'undefined') ownerDocument.removeEventListener('pointerup', $e969f22b6713ca4a$var$handleGlobalPointerEvent);
        else if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    };
}
function $e969f22b6713ca4a$export$ae780daf29e6d456(props) {
    let { onHoverStart: onHoverStart, onHoverChange: onHoverChange, onHoverEnd: onHoverEnd, isDisabled: isDisabled } = props;
    let [isHovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    let state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        isHovered: false,
        ignoreEmulatedMouseEvents: false,
        pointerType: '',
        target: null
    }).current;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])($e969f22b6713ca4a$var$setupGlobalTouchEvents, []);
    let { addGlobalListener: addGlobalListener, removeAllGlobalListeners: removeAllGlobalListeners } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useGlobalListeners$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGlobalListeners"])();
    let { hoverProps: hoverProps, triggerHoverEnd: triggerHoverEnd } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let triggerHoverStart = (event, pointerType)=>{
            state.pointerType = pointerType;
            if (isDisabled || pointerType === 'touch' || state.isHovered || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(event.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(event))) return;
            state.isHovered = true;
            let target = event.currentTarget;
            state.target = target;
            // When an element that is hovered over is removed, no pointerleave event is fired by the browser,
            // even though the originally hovered target may have shrunk in size so it is no longer hovered.
            // However, a pointerover event will be fired on the new target the mouse is over.
            // In Chrome this happens immediately. In Safari and Firefox, it happens upon moving the mouse one pixel.
            addGlobalListener((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(event)), 'pointerover', (e)=>{
                if (state.isHovered && state.target && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(state.target, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) triggerHoverEnd(e, e.pointerType);
            }, {
                capture: true
            });
            if (onHoverStart) onHoverStart({
                type: 'hoverstart',
                target: target,
                pointerType: pointerType
            });
            if (onHoverChange) onHoverChange(true);
            setHovered(true);
        };
        let triggerHoverEnd = (event, pointerType)=>{
            let target = state.target;
            state.pointerType = '';
            state.target = null;
            if (pointerType === 'touch' || !state.isHovered || !target) return;
            state.isHovered = false;
            removeAllGlobalListeners();
            if (onHoverEnd) onHoverEnd({
                type: 'hoverend',
                target: target,
                pointerType: pointerType
            });
            if (onHoverChange) onHoverChange(false);
            setHovered(false);
        };
        let hoverProps = {};
        if (typeof PointerEvent !== 'undefined') {
            hoverProps.onPointerEnter = (e)=>{
                if ($e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents && e.pointerType === 'mouse') return;
                triggerHoverStart(e, e.pointerType);
            };
            hoverProps.onPointerLeave = (e)=>{
                if (!isDisabled && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) triggerHoverEnd(e, e.pointerType);
            };
        } else if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return {
            hoverProps: hoverProps,
            triggerHoverEnd: triggerHoverEnd
        };
    }, [
        onHoverStart,
        onHoverChange,
        onHoverEnd,
        isDisabled,
        state,
        addGlobalListener,
        removeAllGlobalListeners
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Call the triggerHoverEnd as soon as isDisabled changes to true
        // Safe to call triggerHoverEnd, it will early return if we aren't currently hovering
        if (isDisabled) triggerHoverEnd({
            currentTarget: state.target
        }, state.pointerType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        isDisabled
    ]);
    return {
        hoverProps: hoverProps,
        isHovered: isHovered
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useKeyboard.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useKeyboard",
    ()=>$8296dad1a4c5e0dc$export$8f71654801c2f7cd
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$chain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/chain.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$createEventHandler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/createEventHandler.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$createKeyboardShortcutHandler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/createKeyboardShortcutHandler.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $8296dad1a4c5e0dc$export$8f71654801c2f7cd(props) {
    let { shortcuts: shortcuts, allowRepeats: allowRepeats = false, allowComposing: allowComposing = false } = props;
    let onKeyDown;
    let onKeyUp;
    if (shortcuts) {
        let shortcutHandler = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$createKeyboardShortcutHandler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createKeyboardShortcutHandler"])(shortcuts);
        let shortcutOnKeyDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$createEventHandler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createEventHandler"])((e)=>{
            // If keyboard event didn't originate from a child of the current target,
            // then it's a React event coming through a portal. We should ignore it.
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) {
                e.continuePropagation();
                return;
            }
            if (e.nativeEvent?.repeat && !allowRepeats || e.nativeEvent?.isComposing && !allowComposing) {
                e.continuePropagation();
                return;
            }
            shortcutHandler(e);
        });
        let shortcutOnKeyUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$createEventHandler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createEventHandler"])((e)=>{
            // If keyboard event didn't originate from a child of the current target,
            // then it's a React event coming through a portal. We should ignore it.
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) {
                e.continuePropagation();
                return;
            }
            if (e.nativeEvent?.repeat && !allowRepeats || e.nativeEvent?.isComposing && !allowComposing) {
                e.continuePropagation();
                return;
            }
            // implement shortcut handler on keyup, what should the map be called? or should it be another syntax on shortcuts?
            e.continuePropagation();
        });
        onKeyDown = props.onKeyDown ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$chain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chain"])(props.onKeyDown, shortcutOnKeyDown) : shortcutOnKeyDown;
        onKeyUp = props.onKeyUp ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$chain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chain"])(props.onKeyUp, shortcutOnKeyUp) : shortcutOnKeyUp;
    } else {
        onKeyDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$createEventHandler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createEventHandler"])(props.onKeyDown);
        onKeyUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$createEventHandler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createEventHandler"])(props.onKeyUp);
    }
    return {
        keyboardProps: props.isDisabled ? {} : {
            onKeyDown: onKeyDown,
            onKeyUp: onKeyUp
        }
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/usePress.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "usePress",
    ()=>$d27d541f9569d26d$export$45712eceda6fad21
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$chain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/chain.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/utils.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$textSelection$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/textSelection.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$getNonce$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/getNonce.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/platform.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isVirtualEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$openLink$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/openLink.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$context$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/context.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useEffectEvent.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useGlobalListeners$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useSyncRef$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useSyncRef.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Portions of the code in this file are based on code from react.
// Original licensing for the following can be found in the
// NOTICE file in the root directory of this source tree.
// See https://github.com/facebook/react/tree/cc7c1aece46a6b69b41958d731e0fd27c94bfc6c/packages/react-interactions
function $d27d541f9569d26d$var$usePressResponderContext(props) {
    // Consume context from <PressResponder> and merge with props.
    let context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$context$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PressResponderContext"]));
    if (context) {
        // Prevent mergeProps from merging ref.
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        let { register: register, ref: ref, ...contextProps } = context;
        props = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(contextProps, props);
        register();
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useSyncRef$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncRef"])(context, props.ref);
    return props;
}
class $d27d541f9569d26d$var$PressEvent {
    #shouldStopPropagation;
    constructor(type, pointerType, originalEvent, state){
        this.#shouldStopPropagation = true;
        let currentTarget = state?.target ?? originalEvent.currentTarget;
        const rect = currentTarget?.getBoundingClientRect();
        let x, y = 0;
        let clientX, clientY = null;
        if (originalEvent.clientX != null && originalEvent.clientY != null) {
            clientX = originalEvent.clientX;
            clientY = originalEvent.clientY;
        }
        if (rect) {
            if (clientX != null && clientY != null) {
                x = clientX - rect.left;
                y = clientY - rect.top;
            } else {
                x = rect.width / 2;
                y = rect.height / 2;
            }
        }
        this.type = type;
        this.pointerType = pointerType;
        this.target = originalEvent.currentTarget;
        this.shiftKey = originalEvent.shiftKey;
        this.metaKey = originalEvent.metaKey;
        this.ctrlKey = originalEvent.ctrlKey;
        this.altKey = originalEvent.altKey;
        this.x = x;
        this.y = y;
        this.key = originalEvent.key;
    }
    continuePropagation() {
        this.#shouldStopPropagation = false;
    }
    get shouldStopPropagation() {
        return this.#shouldStopPropagation;
    }
}
const $d27d541f9569d26d$var$LINK_CLICKED = Symbol('linkClicked');
const $d27d541f9569d26d$var$STYLE_ID = 'react-aria-pressable-style';
const $d27d541f9569d26d$var$PRESSABLE_ATTRIBUTE = 'data-react-aria-pressable';
function $d27d541f9569d26d$export$45712eceda6fad21(props) {
    let { onPress: onPress, onPressChange: onPressChange, onPressStart: onPressStart, onPressEnd: onPressEnd, onPressUp: onPressUp, onClick: onClick, isDisabled: isDisabled, isPressed: isPressedProp, preventFocusOnPress: preventFocusOnPress, shouldCancelOnPointerExit: shouldCancelOnPointerExit, allowTextSelectionOnPress: allowTextSelectionOnPress, ref: domRef, ...domProps } = $d27d541f9569d26d$var$usePressResponderContext(props);
    let [isPressed, setPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    let ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        isPressed: false,
        ignoreEmulatedMouseEvents: false,
        didFirePressStart: false,
        isTriggeringEvent: false,
        activePointerId: null,
        target: null,
        isOverTarget: false,
        pointerType: null,
        disposables: []
    });
    let { addGlobalListener: addGlobalListener, removeAllGlobalListeners: removeAllGlobalListeners } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useGlobalListeners$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGlobalListeners"])();
    let triggerPressStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((originalEvent, pointerType)=>{
        let state = ref.current;
        if (isDisabled || state.didFirePressStart) return false;
        let shouldStopPropagation = true;
        state.isTriggeringEvent = true;
        if (onPressStart) {
            let event = new $d27d541f9569d26d$var$PressEvent('pressstart', pointerType, originalEvent);
            onPressStart(event);
            shouldStopPropagation = event.shouldStopPropagation;
        }
        if (onPressChange) onPressChange(true);
        state.isTriggeringEvent = false;
        state.didFirePressStart = true;
        setPressed(true);
        return shouldStopPropagation;
    }, [
        isDisabled,
        onPressStart,
        onPressChange
    ]);
    let triggerPressEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((originalEvent, pointerType, wasPressed = true)=>{
        let state = ref.current;
        if (!state.didFirePressStart) return false;
        state.didFirePressStart = false;
        state.isTriggeringEvent = true;
        let shouldStopPropagation = true;
        if (onPressEnd) {
            let event = new $d27d541f9569d26d$var$PressEvent('pressend', pointerType, originalEvent);
            onPressEnd(event);
            shouldStopPropagation = event.shouldStopPropagation;
        }
        if (onPressChange) onPressChange(false);
        setPressed(false);
        if (onPress && wasPressed && !isDisabled) {
            let event = new $d27d541f9569d26d$var$PressEvent('press', pointerType, originalEvent);
            onPress(event);
            shouldStopPropagation &&= event.shouldStopPropagation;
        }
        state.isTriggeringEvent = false;
        return shouldStopPropagation;
    }, [
        isDisabled,
        onPressEnd,
        onPressChange,
        onPress
    ]);
    let triggerPressEndEvent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffectEvent"])(triggerPressEnd);
    let triggerPressUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((originalEvent, pointerType)=>{
        let state = ref.current;
        if (isDisabled) return false;
        if (onPressUp) {
            state.isTriggeringEvent = true;
            let event = new $d27d541f9569d26d$var$PressEvent('pressup', pointerType, originalEvent);
            onPressUp(event);
            state.isTriggeringEvent = false;
            return event.shouldStopPropagation;
        }
        return true;
    }, [
        isDisabled,
        onPressUp
    ]);
    let triggerPressUpEvent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffectEvent"])(triggerPressUp);
    let cancel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        let state = ref.current;
        if (state.isPressed && state.target) {
            if (state.didFirePressStart && state.pointerType != null) triggerPressEnd($d27d541f9569d26d$var$createEvent(state.target, e), state.pointerType, false);
            state.isPressed = false;
            state.isOverTarget = false;
            state.activePointerId = null;
            state.pointerType = null;
            removeAllGlobalListeners();
            if (!allowTextSelectionOnPress) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$textSelection$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restoreTextSelection"])(state.target);
            for (let dispose of state.disposables)dispose();
            state.disposables = [];
        }
    }, [
        allowTextSelectionOnPress,
        removeAllGlobalListeners,
        triggerPressEnd
    ]);
    let cancelEvent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffectEvent"])(cancel);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isDisabled && ref.current.isPressed) cancelEvent({
            currentTarget: ref.current.target,
            shiftKey: false,
            ctrlKey: false,
            metaKey: false,
            altKey: false
        });
    }, [
        isDisabled
    ]);
    let cancelOnPointerExit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        if (shouldCancelOnPointerExit) cancel(e);
    }, [
        shouldCancelOnPointerExit,
        cancel
    ]);
    let triggerClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        if (isDisabled) return;
        onClick?.(e);
    }, [
        isDisabled,
        onClick
    ]);
    let triggerSyntheticClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e, target)=>{
        if (isDisabled) return;
        // Some third-party libraries pass in onClick instead of onPress.
        // Create a fake mouse event and trigger onClick as well.
        // This matches the browser's native activation behavior for certain elements (e.g. button).
        // https://html.spec.whatwg.org/#activation
        // https://html.spec.whatwg.org/#fire-a-synthetic-pointer-event
        if (onClick) {
            let event = new MouseEvent('click', e);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setEventTarget"])(event, target);
            onClick((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createSyntheticEvent"])(event));
        }
    }, [
        isDisabled,
        onClick
    ]);
    let pressProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let state = ref.current;
        let pressProps = {
            onKeyDown (e) {
                if ($d27d541f9569d26d$var$isValidKeyboardEvent(e.nativeEvent, e.currentTarget) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) {
                    if ($d27d541f9569d26d$var$shouldPreventDefaultKeyboard((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e), e.key)) e.preventDefault();
                    // If the event is repeating, it may have started on a different element
                    // after which focus moved to the current element. Ignore these events and
                    // only handle the first key down event.
                    let shouldStopPropagation = true;
                    if (!state.isPressed && !e.repeat) {
                        state.target = e.currentTarget;
                        state.isPressed = true;
                        state.pointerType = 'keyboard';
                        shouldStopPropagation = triggerPressStart(e, 'keyboard');
                    }
                    // Focus may move before the key up event, so register the event on the document
                    // instead of the same element where the key down event occurred. Make it capturing so that it will trigger
                    // before stopPropagation from useKeyboard on a child element may happen and thus we can still call triggerPress for the parent element.
                    let originalTarget = e.currentTarget;
                    let pressUp = (e)=>{
                        if ($d27d541f9569d26d$var$isValidKeyboardEvent(e, originalTarget) && !e.repeat && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(originalTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)) && state.target) triggerPressUpEvent($d27d541f9569d26d$var$createEvent(state.target, e), 'keyboard');
                    };
                    addGlobalListener((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(e.currentTarget), 'keyup', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$chain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chain"])(pressUp, onKeyUp), true);
                    if (shouldStopPropagation) e.stopPropagation();
                    // Keep track of the keydown events that occur while the Meta (e.g. Command) key is held.
                    // macOS has a bug where keyup events are not fired while the Meta key is down.
                    // When the Meta key itself is released we will get an event for that, and we'll act as if
                    // all of these other keys were released as well.
                    // https://bugs.chromium.org/p/chromium/issues/detail?id=1393524
                    // https://bugs.webkit.org/show_bug.cgi?id=55291
                    // https://bugzilla.mozilla.org/show_bug.cgi?id=1299553
                    if (e.metaKey && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMac"])()) state.metaKeyEvents?.set(e.key, e.nativeEvent);
                } else if (e.key === 'Meta') state.metaKeyEvents = new Map();
            },
            onClick (e) {
                if (e && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) return;
                if (e && e.button === 0 && !state.isTriggeringEvent && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$openLink$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["openLink"]).isOpening) {
                    let shouldStopPropagation = true;
                    if (isDisabled) e.preventDefault();
                    // If triggered from a screen reader or by using element.click(),
                    // trigger as if it were a keyboard click.
                    if (!state.ignoreEmulatedMouseEvents && !state.isPressed && (state.pointerType === 'virtual' || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isVirtualEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isVirtualClick"])(e.nativeEvent))) {
                        let stopPressStart = triggerPressStart(e, 'virtual');
                        let stopPressUp = triggerPressUpEvent(e, 'virtual');
                        let stopPressEnd = triggerPressEndEvent(e, 'virtual');
                        triggerClick(e);
                        shouldStopPropagation = stopPressStart && stopPressUp && stopPressEnd;
                    } else if (state.isPressed && state.pointerType !== 'keyboard') {
                        let pointerType = state.pointerType || e.nativeEvent.pointerType || 'virtual';
                        let stopPressUp = triggerPressUpEvent($d27d541f9569d26d$var$createEvent(e.currentTarget, e), pointerType);
                        let stopPressEnd = triggerPressEndEvent($d27d541f9569d26d$var$createEvent(e.currentTarget, e), pointerType, true);
                        shouldStopPropagation = stopPressUp && stopPressEnd;
                        state.isOverTarget = false;
                        triggerClick(e);
                        // oxlint-disable-next-line react/react-compiler
                        cancelEvent(e);
                    }
                    state.ignoreEmulatedMouseEvents = false;
                    if (shouldStopPropagation) e.stopPropagation();
                }
            }
        };
        let onKeyUp = (e)=>{
            if (state.isPressed && state.target && $d27d541f9569d26d$var$isValidKeyboardEvent(e, state.target)) {
                if ($d27d541f9569d26d$var$shouldPreventDefaultKeyboard((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e), e.key)) e.preventDefault();
                let target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
                let wasPressed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(state.target, target);
                triggerPressEndEvent($d27d541f9569d26d$var$createEvent(state.target, e), 'keyboard', wasPressed);
                if (wasPressed) triggerSyntheticClick(e, state.target);
                removeAllGlobalListeners();
                // If a link was triggered with a key other than Enter, open the URL ourselves.
                // This means the link has a role override, and the default browser behavior
                // only applies when using the Enter key.
                if (e.key !== 'Enter' && $d27d541f9569d26d$var$isHTMLAnchorLink(state.target) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(state.target, target) && !e[$d27d541f9569d26d$var$LINK_CLICKED]) {
                    // Store a hidden property on the event so we only trigger link click once,
                    // even if there are multiple usePress instances attached to the element.
                    e[$d27d541f9569d26d$var$LINK_CLICKED] = true;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$openLink$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["openLink"])(state.target, e, false);
                }
                state.isPressed = false;
                state.metaKeyEvents?.delete(e.key);
            } else if (e.key === 'Meta' && state.metaKeyEvents?.size) {
                // If we recorded keydown events that occurred while the Meta key was pressed,
                // and those haven't received keyup events already, fire keyup events ourselves.
                // See comment above for more info about the macOS bug causing this.
                let events = state.metaKeyEvents;
                state.metaKeyEvents = undefined;
                for (let event of events.values())state.target?.dispatchEvent(new KeyboardEvent('keyup', event));
            }
        };
        if (typeof PointerEvent !== 'undefined') {
            pressProps.onPointerDown = (e)=>{
                // Only handle left clicks, and ignore events that bubbled through portals.
                if (e.button !== 0 || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) return;
                // iOS safari fires pointer events from VoiceOver with incorrect coordinates/target.
                // Ignore and let the onClick handler take care of it instead.
                // https://bugs.webkit.org/show_bug.cgi?id=222627
                // https://bugs.webkit.org/show_bug.cgi?id=223202
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isVirtualEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isVirtualPointerEvent"])(e.nativeEvent)) {
                    state.pointerType = 'virtual';
                    return;
                }
                state.pointerType = e.pointerType;
                let shouldStopPropagation = true;
                if (!state.isPressed) {
                    state.isPressed = true;
                    state.isOverTarget = true;
                    state.activePointerId = e.pointerId;
                    state.target = e.currentTarget;
                    if (!allowTextSelectionOnPress) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$textSelection$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["disableTextSelection"])(state.target);
                    shouldStopPropagation = triggerPressStart(e, state.pointerType);
                    // Release pointer capture so that touch interactions can leave the original target.
                    // This enables onPointerLeave and onPointerEnter to fire.
                    let target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
                    if ('releasePointerCapture' in target) {
                        if ('hasPointerCapture' in target) {
                            if (target.hasPointerCapture(e.pointerId)) target.releasePointerCapture(e.pointerId);
                        } else target.releasePointerCapture(e.pointerId);
                    }
                    addGlobalListener((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(e.currentTarget), 'pointerup', onPointerUp, false);
                    addGlobalListener((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(e.currentTarget), 'pointercancel', onPointerCancel, false);
                }
                if (shouldStopPropagation) e.stopPropagation();
            };
            pressProps.onMouseDown = (e)=>{
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) return;
                if (e.button === 0) {
                    if (preventFocusOnPress) {
                        let dispose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$utils$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["preventFocus"])(e.target);
                        if (dispose) state.disposables.push(dispose);
                    }
                    e.stopPropagation();
                }
            };
            pressProps.onPointerUp = (e)=>{
                // iOS fires pointerup with zero width and height, so check the pointerType recorded during pointerdown.
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)) || state.pointerType === 'virtual') return;
                // Only handle left clicks. If isPressed is true, delay until onClick.
                if (e.button === 0 && !state.isPressed) triggerPressUpEvent(e, state.pointerType || e.pointerType);
            };
            pressProps.onPointerEnter = (e)=>{
                if (e.pointerId === state.activePointerId && state.target && !state.isOverTarget && state.pointerType != null) {
                    state.isOverTarget = true;
                    triggerPressStart($d27d541f9569d26d$var$createEvent(state.target, e), state.pointerType);
                }
            };
            pressProps.onPointerLeave = (e)=>{
                if (e.pointerId === state.activePointerId && state.target && state.isOverTarget && state.pointerType != null) {
                    state.isOverTarget = false;
                    triggerPressEndEvent($d27d541f9569d26d$var$createEvent(state.target, e), state.pointerType, false);
                    cancelOnPointerExit(e);
                }
            };
            let onPointerUp = (e)=>{
                if (e.pointerId === state.activePointerId && state.isPressed && e.button === 0 && state.target) {
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(state.target, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)) && state.pointerType != null) {
                        // Wait for onClick to fire onPress. This avoids browser issues when the DOM
                        // is mutated between onPointerUp and onClick, and is more compatible with third party libraries.
                        // https://github.com/adobe/react-spectrum/issues/1513
                        // https://issues.chromium.org/issues/40732224
                        // However, iOS and Android do not focus or fire onClick after a long press.
                        // We work around this by triggering a click ourselves after a timeout.
                        // This timeout is canceled during the click event in case the real one fires first.
                        // The timeout must be at least 32ms, because Safari on iOS delays the click event on
                        // non-form elements without certain ARIA roles (for hover emulation).
                        // https://github.com/WebKit/WebKit/blob/dccfae42bb29bd4bdef052e469f604a9387241c0/Source/WebKit/WebProcess/WebPage/ios/WebPageIOS.mm#L875-L892
                        let clicked = false;
                        let timeout = setTimeout(()=>{
                            if (state.isPressed && state.target instanceof HTMLElement) {
                                if (clicked) cancelEvent(e);
                                else {
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["focusWithoutScrolling"])(state.target);
                                    state.target.click();
                                }
                            }
                        }, 80);
                        // Use a capturing listener to track if a click occurred.
                        // If stopPropagation is called it may never reach our handler.
                        addGlobalListener(e.currentTarget, 'click', ()=>clicked = true, true);
                        state.disposables.push(()=>clearTimeout(timeout));
                    } else cancelEvent(e);
                    // Ignore subsequent onPointerLeave event before onClick on touch devices.
                    state.isOverTarget = false;
                }
            };
            let onPointerCancel = (e)=>{
                cancelEvent(e);
            };
            pressProps.onDragStart = (e)=>{
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(e.currentTarget, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e))) return;
                // Safari does not call onPointerCancel when a drag starts, whereas Chrome and Firefox do.
                cancelEvent(e);
            };
        } else if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return pressProps;
    }, [
        addGlobalListener,
        isDisabled,
        preventFocusOnPress,
        removeAllGlobalListeners,
        allowTextSelectionOnPress,
        cancelOnPointerExit,
        triggerPressStart,
        triggerClick,
        triggerSyntheticClick
    ]);
    // Avoid onClick delay for double tap to zoom by default.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!domRef || ("TURBOPACK compile-time value", "development") === 'test') return;
        const ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(domRef.current);
        if (!ownerDocument || !ownerDocument.head || ownerDocument.getElementById($d27d541f9569d26d$var$STYLE_ID)) return;
        const style = ownerDocument.createElement('style');
        style.id = $d27d541f9569d26d$var$STYLE_ID;
        let nonce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$getNonce$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getNonce"])(ownerDocument);
        if (nonce) style.nonce = nonce;
        // touchAction: 'manipulation' is supposed to be equivalent, but in
        // Safari it causes onPointerCancel not to fire on scroll.
        // https://bugs.webkit.org/show_bug.cgi?id=240917
        style.textContent = `
@layer {
  [${$d27d541f9569d26d$var$PRESSABLE_ATTRIBUTE}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim();
        ownerDocument.head.prepend(style);
    }, [
        domRef
    ]);
    // Remove user-select: none in case component unmounts immediately after pressStart
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let state = ref.current;
        return ()=>{
            if (!allowTextSelectionOnPress) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$textSelection$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restoreTextSelection"])(state.target ?? undefined);
            for (let dispose of state.disposables)dispose();
            state.disposables = [];
        };
    }, [
        allowTextSelectionOnPress
    ]);
    return {
        isPressed: isPressedProp || isPressed,
        // oxlint-disable-next-line react/react-compiler
        pressProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(domProps, pressProps, {
            [$d27d541f9569d26d$var$PRESSABLE_ATTRIBUTE]: true
        })
    };
}
function $d27d541f9569d26d$var$isHTMLAnchorLink(target) {
    return target.tagName === 'A' && target.hasAttribute('href');
}
function $d27d541f9569d26d$var$isValidKeyboardEvent(event, currentTarget) {
    const { key: key, code: code } = event;
    const element = currentTarget;
    const role = element.getAttribute('role');
    // Accessibility for keyboards. Space and Enter only.
    // "Spacebar" is for IE 11
    return (key === 'Enter' || key === ' ' || key === 'Spacebar' || code === 'Space') && !(element instanceof (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(element).HTMLInputElement && !$d27d541f9569d26d$var$isValidInputKey(element, key) || element instanceof (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(element).HTMLTextAreaElement || element.isContentEditable) && // Links should only trigger with Enter key
    !((role === 'link' || !role && $d27d541f9569d26d$var$isHTMLAnchorLink(element)) && key !== 'Enter');
}
function $d27d541f9569d26d$var$getTouchFromEvent(event) {
    const { targetTouches: targetTouches } = event;
    if (targetTouches.length > 0) return targetTouches[0];
    return null;
}
function $d27d541f9569d26d$var$getTouchById(event, pointerId) {
    const changedTouches = event.changedTouches;
    for(let i = 0; i < changedTouches.length; i++){
        const touch = changedTouches[i];
        if (touch.identifier === pointerId) return touch;
    }
    return null;
}
function $d27d541f9569d26d$var$createTouchEvent(target, e) {
    let clientX = 0;
    let clientY = 0;
    if (e.targetTouches && e.targetTouches.length === 1) {
        clientX = e.targetTouches[0].clientX;
        clientY = e.targetTouches[0].clientY;
    }
    return {
        currentTarget: target,
        shiftKey: e.shiftKey,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        altKey: e.altKey,
        clientX: clientX,
        clientY: clientY
    };
}
function $d27d541f9569d26d$var$createEvent(target, e) {
    let clientX = e.clientX;
    let clientY = e.clientY;
    return {
        currentTarget: target,
        shiftKey: e.shiftKey,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        altKey: e.altKey,
        clientX: clientX,
        clientY: clientY,
        key: e.key
    };
}
function $d27d541f9569d26d$var$getPointClientRect(point) {
    let offsetX = 0;
    let offsetY = 0;
    if (point.width !== undefined) offsetX = point.width / 2;
    else if (point.radiusX !== undefined) offsetX = point.radiusX;
    if (point.height !== undefined) offsetY = point.height / 2;
    else if (point.radiusY !== undefined) offsetY = point.radiusY;
    return {
        top: point.clientY - offsetY,
        right: point.clientX + offsetX,
        bottom: point.clientY + offsetY,
        left: point.clientX - offsetX
    };
}
function $d27d541f9569d26d$var$areRectanglesOverlapping(a, b) {
    // check if they cannot overlap on x axis
    if (a.left > b.right || b.left > a.right) return false;
    // check if they cannot overlap on y axis
    if (a.top > b.bottom || b.top > a.bottom) return false;
    return true;
}
function $d27d541f9569d26d$var$isOverTarget(point, target) {
    let rect = target.getBoundingClientRect();
    let pointRect = $d27d541f9569d26d$var$getPointClientRect(point);
    return $d27d541f9569d26d$var$areRectanglesOverlapping(rect, pointRect);
}
function $d27d541f9569d26d$var$shouldPreventDefaultUp(target) {
    if (target instanceof HTMLInputElement) return false;
    if (target instanceof HTMLButtonElement) return target.type !== 'submit' && target.type !== 'reset';
    if ($d27d541f9569d26d$var$isHTMLAnchorLink(target)) return false;
    return true;
}
function $d27d541f9569d26d$var$shouldPreventDefaultKeyboard(target, key) {
    // Don't prevent the contextmenu shortcut on mac.
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMac"])() && key === 'Enter') return false;
    if (target instanceof HTMLInputElement) {
        if (key === 'Enter' && (target.type === 'checkbox' || target.type === 'radio')) return false;
        return !$d27d541f9569d26d$var$isValidInputKey(target, key);
    }
    return $d27d541f9569d26d$var$shouldPreventDefaultUp(target);
}
const $d27d541f9569d26d$var$nonTextInputTypes = new Set([
    'checkbox',
    'radio',
    'range',
    'color',
    'file',
    'image',
    'button',
    'submit',
    'reset'
]);
function $d27d541f9569d26d$var$isValidInputKey(target, key) {
    // Only space should toggle checkboxes and radios, not enter.
    return target.type === 'checkbox' || target.type === 'radio' ? key === ' ' : $d27d541f9569d26d$var$nonTextInputTypes.has(target.type);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/utils.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createSyntheticEvent",
    ()=>$a92dc41f639950be$export$525bc4921d56d4a,
    "ignoreFocusEvent",
    ()=>$a92dc41f639950be$export$fda7da73ab5d4c48,
    "preventFocus",
    ()=>$a92dc41f639950be$export$cabe61c495ee3649,
    "setEventTarget",
    ()=>$a92dc41f639950be$export$c2b7abe5d61ec696,
    "useSyntheticBlurEvent",
    ()=>$a92dc41f639950be$export$715c682d09d639cc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isFocusable.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $a92dc41f639950be$export$525bc4921d56d4a(nativeEvent) {
    let event = nativeEvent;
    event.nativeEvent = nativeEvent;
    event.isDefaultPrevented = ()=>event.defaultPrevented;
    // cancelBubble is technically deprecated in the spec, but still supported in all browsers.
    event.isPropagationStopped = ()=>event.cancelBubble;
    event.persist = ()=>{};
    return event;
}
function $a92dc41f639950be$export$c2b7abe5d61ec696(event, target) {
    Object.defineProperty(event, 'target', {
        value: target
    });
    Object.defineProperty(event, 'currentTarget', {
        value: target
    });
}
function $a92dc41f639950be$export$715c682d09d639cc(onBlur) {
    let stateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        isFocused: false,
        observer: null
    });
    // Clean up MutationObserver on unmount. See below.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        const state = stateRef.current;
        return ()=>{
            if (state.observer) {
                state.observer.disconnect();
                state.observer = null;
            }
        };
    }, []);
    // This function is called during a React onFocus event.
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        // React does not fire onBlur when an element is disabled. https://github.com/facebook/react/issues/9142
        // Most browsers fire a native focusout event in this case, except for Firefox. In that case, we use a
        // MutationObserver to watch for the disabled attribute, and dispatch these events ourselves.
        // For browsers that do, focusout fires before the MutationObserver, so onBlur should not fire twice.
        let eventTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
        if (eventTarget instanceof HTMLButtonElement || eventTarget instanceof HTMLInputElement || eventTarget instanceof HTMLTextAreaElement || eventTarget instanceof HTMLSelectElement) {
            stateRef.current.isFocused = true;
            let target = eventTarget;
            let onBlurHandler = (e)=>{
                stateRef.current.isFocused = false;
                if (target.disabled) {
                    // For backward compatibility, dispatch a (fake) React synthetic event.
                    let event = $a92dc41f639950be$export$525bc4921d56d4a(e);
                    onBlur?.(event);
                }
                // We no longer need the MutationObserver once the target is blurred.
                if (stateRef.current.observer) {
                    stateRef.current.observer.disconnect();
                    stateRef.current.observer = null;
                }
            };
            target.addEventListener('focusout', onBlurHandler, {
                once: true
            });
            stateRef.current.observer = new MutationObserver(()=>{
                if (stateRef.current.isFocused && target.disabled) {
                    stateRef.current.observer?.disconnect();
                    let relatedTargetEl = target === (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])() ? null : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])();
                    target.dispatchEvent(new FocusEvent('blur', {
                        relatedTarget: relatedTargetEl
                    }));
                    target.dispatchEvent(new FocusEvent('focusout', {
                        bubbles: true,
                        relatedTarget: relatedTargetEl
                    }));
                }
            });
            stateRef.current.observer.observe(target, {
                attributes: true,
                attributeFilter: [
                    'disabled'
                ]
            });
        }
    }, [
        onBlur
    ]);
}
let $a92dc41f639950be$export$fda7da73ab5d4c48 = false;
function $a92dc41f639950be$export$cabe61c495ee3649(target) {
    // The browser will focus the nearest focusable ancestor of our target.
    while(target && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isFocusable"])(target, {
        skipVisibilityCheck: true
    }))target = target.parentElement;
    let ownerWindow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(target);
    let activeElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveElement"])(ownerWindow.document);
    if (!activeElement || activeElement === target) return;
    // Listen on the target's root (document or shadow root) so we catch focus events inside
    // shadow DOM; they do not reach the main window.
    let targetRoot = target?.getRootNode();
    let root = targetRoot != null && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isShadowRoot"])(targetRoot) ? targetRoot : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(target);
    // Focus is "moving to target" when it moves to the button or to a descendant of the button
    // (e.g. SVG icon)
    let isFocusMovingToTarget = (focusTarget)=>focusTarget === target || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isNode"])(focusTarget) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(target, focusTarget);
    // Blur/focusout events have their target as the element losing focus. Stop propagation when
    // that is the previously focused element (activeElement) or a descendant (e.g. in shadow DOM).
    let isBlurFromActiveElement = (eventTarget)=>eventTarget === activeElement || activeElement != null && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isNode"])(eventTarget) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nodeContains"])(activeElement, eventTarget);
    $a92dc41f639950be$export$fda7da73ab5d4c48 = true;
    let isRefocusing = false;
    let onBlur = (e)=>{
        if (isBlurFromActiveElement((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)) || isRefocusing) e.stopImmediatePropagation();
    };
    let onFocusOut = (e)=>{
        if (isBlurFromActiveElement((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)) || isRefocusing) {
            e.stopImmediatePropagation();
            // If there was no focusable ancestor, we don't expect a focus event.
            // Re-focus the original active element here.
            if (!target && !isRefocusing) {
                isRefocusing = true;
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["focusWithoutScrolling"])(activeElement);
                cleanup();
            }
        }
    };
    let onFocus = (e)=>{
        if (isFocusMovingToTarget((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)) || isRefocusing) e.stopImmediatePropagation();
    };
    let onFocusIn = (e)=>{
        if (isFocusMovingToTarget((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e)) || isRefocusing) {
            e.stopImmediatePropagation();
            if (!isRefocusing) {
                isRefocusing = true;
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["focusWithoutScrolling"])(activeElement);
                cleanup();
            }
        }
    };
    root.addEventListener('blur', onBlur, true);
    root.addEventListener('focusout', onFocusOut, true);
    root.addEventListener('focusin', onFocusIn, true);
    root.addEventListener('focus', onFocus, true);
    let cleanup = ()=>{
        cancelAnimationFrame(raf);
        root.removeEventListener('blur', onBlur, true);
        root.removeEventListener('focusout', onFocusOut, true);
        root.removeEventListener('focusin', onFocusIn, true);
        root.removeEventListener('focus', onFocus, true);
        $a92dc41f639950be$export$fda7da73ab5d4c48 = false;
        isRefocusing = false;
    };
    let raf = requestAnimationFrame(cleanup);
    return cleanup;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/label/useField.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useField",
    ()=>$191c9b6d48a0a4e2$export$294aa081a6c6f55d
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$label$2f$useLabel$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/label/useLabel.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useId.mjs [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2021 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $191c9b6d48a0a4e2$export$294aa081a6c6f55d(props) {
    let { description: description, errorMessage: errorMessage, isInvalid: isInvalid, validationState: validationState } = props;
    let { labelProps: labelProps, fieldProps: fieldProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$label$2f$useLabel$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLabel"])(props);
    let descriptionId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlotId"])([
        Boolean(description),
        Boolean(errorMessage),
        isInvalid,
        validationState
    ]);
    let errorMessageId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlotId"])([
        Boolean(description),
        Boolean(errorMessage),
        isInvalid,
        validationState
    ]);
    fieldProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(fieldProps, {
        'aria-describedby': [
            descriptionId,
            // Use aria-describedby for error message because aria-errormessage is unsupported using VoiceOver or NVDA. See https://github.com/adobe/react-spectrum/issues/1346#issuecomment-740136268
            errorMessageId,
            props['aria-describedby']
        ].filter(Boolean).join(' ') || undefined
    });
    return {
        labelProps: labelProps,
        fieldProps: fieldProps,
        descriptionProps: {
            id: descriptionId
        },
        errorMessageProps: {
            id: errorMessageId
        }
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/label/useLabel.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useLabel",
    ()=>$0beb20c9744a2065$export$8467354a121f1b9f
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useId.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLabels$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLabels.mjs [app-ssr] (ecmascript)");
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $0beb20c9744a2065$export$8467354a121f1b9f(props) {
    let { id: id, label: label, 'aria-labelledby': ariaLabelledby, 'aria-label': ariaLabel, labelElementType: labelElementType = 'label' } = props;
    id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])(id);
    let labelId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    let labelProps = {};
    if (label) {
        ariaLabelledby = ariaLabelledby ? `${labelId} ${ariaLabelledby}` : labelId;
        labelProps = {
            id: labelId,
            htmlFor: labelElementType === 'label' ? id : undefined
        };
    } else if (!ariaLabelledby && !ariaLabel && ("TURBOPACK compile-time value", "development") !== 'production') console.warn('If you do not provide a visible label, you must specify an aria-label or aria-labelledby attribute for accessibility');
    let fieldProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLabels$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLabels"])({
        id: id,
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledby
    });
    return {
        labelProps: labelProps,
        fieldProps: fieldProps
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/live-announcer/LiveAnnouncer.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "announce",
    ()=>$a46cf152bb926da5$export$a9b970dcc4ae71a9,
    "clearAnnouncer",
    ()=>$a46cf152bb926da5$export$d10ae4f68404609a,
    "destroyAnnouncer",
    ()=>$a46cf152bb926da5$export$d8686216b8b81b2f
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ /* Inspired by https://github.com/AlmeroSteyn/react-aria-live */ const $a46cf152bb926da5$var$LIVEREGION_TIMEOUT_DELAY = 7000;
let $a46cf152bb926da5$var$liveAnnouncer = null;
function $a46cf152bb926da5$export$a9b970dcc4ae71a9(message, assertiveness = 'assertive', timeout = $a46cf152bb926da5$var$LIVEREGION_TIMEOUT_DELAY) {
    if (!$a46cf152bb926da5$var$liveAnnouncer) {
        $a46cf152bb926da5$var$liveAnnouncer = new $a46cf152bb926da5$var$LiveAnnouncer();
        // wait for the live announcer regions to be added to the dom, then announce
        // otherwise Safari won't announce the message if it's added too quickly
        // found most times less than 100ms were not consistent when announcing with Safari
        // IS_REACT_ACT_ENVIRONMENT is used by React 18. Previous versions checked for the `jest` global.
        // https://github.com/reactwg/react-18/discussions/102
        // if we're in a test environment, announce without waiting
        if (!(typeof IS_REACT_ACT_ENVIRONMENT === 'boolean' ? IS_REACT_ACT_ENVIRONMENT : typeof jest !== 'undefined')) setTimeout(()=>{
            if ($a46cf152bb926da5$var$liveAnnouncer?.isAttached()) $a46cf152bb926da5$var$liveAnnouncer?.announce(message, assertiveness, timeout);
        }, 100);
        else $a46cf152bb926da5$var$liveAnnouncer.announce(message, assertiveness, timeout);
    } else $a46cf152bb926da5$var$liveAnnouncer.announce(message, assertiveness, timeout);
}
function $a46cf152bb926da5$export$d10ae4f68404609a(assertiveness) {
    if ($a46cf152bb926da5$var$liveAnnouncer) $a46cf152bb926da5$var$liveAnnouncer.clear(assertiveness);
}
function $a46cf152bb926da5$export$d8686216b8b81b2f() {
    if ($a46cf152bb926da5$var$liveAnnouncer) {
        $a46cf152bb926da5$var$liveAnnouncer.destroy();
        $a46cf152bb926da5$var$liveAnnouncer = null;
    }
}
// LiveAnnouncer is implemented using vanilla DOM, not React. That's because as of React 18
// ReactDOM.render is deprecated, and the replacement, ReactDOM.createRoot is moved into a
// subpath import `react-dom/client`. That makes it hard for us to support multiple React versions.
// As a global API, we can't use portals without introducing a breaking API change. LiveAnnouncer
// is simple enough to implement without React, so that's what we do here.
// See this discussion for more details: https://github.com/reactwg/react-18/discussions/125#discussioncomment-2382638
class $a46cf152bb926da5$var$LiveAnnouncer {
    constructor(){
        this.node = null;
        this.assertiveLog = null;
        this.politeLog = null;
        if (typeof document !== 'undefined') {
            this.node = document.createElement('div');
            this.node.dataset.liveAnnouncer = 'true';
            // copied from VisuallyHidden
            Object.assign(this.node.style, {
                border: 0,
                clip: 'rect(0 0 0 0)',
                clipPath: 'inset(50%)',
                height: '1px',
                margin: '-1px',
                overflow: 'hidden',
                padding: 0,
                position: 'absolute',
                width: '1px',
                whiteSpace: 'nowrap'
            });
            this.assertiveLog = this.createLog('assertive');
            this.node.appendChild(this.assertiveLog);
            this.politeLog = this.createLog('polite');
            this.node.appendChild(this.politeLog);
            document.body.prepend(this.node);
        }
    }
    isAttached() {
        return this.node?.isConnected;
    }
    createLog(ariaLive) {
        let node = document.createElement('div');
        node.setAttribute('role', 'log');
        node.setAttribute('aria-live', ariaLive);
        node.setAttribute('aria-relevant', 'additions');
        return node;
    }
    destroy() {
        if (!this.node) return;
        document.body.removeChild(this.node);
        this.node = null;
    }
    announce(message, assertiveness = 'assertive', timeout = $a46cf152bb926da5$var$LIVEREGION_TIMEOUT_DELAY) {
        if (!this.node) return;
        let node = document.createElement('div');
        if (typeof message === 'object') {
            // To read an aria-labelledby, the element must have an appropriate role, such as img.
            node.setAttribute('role', 'img');
            node.setAttribute('aria-labelledby', message['aria-labelledby']);
        } else node.textContent = message;
        if (assertiveness === 'assertive') this.assertiveLog?.appendChild(node);
        else this.politeLog?.appendChild(node);
        if (message !== '') setTimeout(()=>{
            node.remove();
        }, timeout);
    }
    clear(assertiveness) {
        if (!this.node) return;
        if ((!assertiveness || assertiveness === 'assertive') && this.assertiveLog) this.assertiveLog.innerHTML = '';
        if ((!assertiveness || assertiveness === 'polite') && this.politeLog) this.politeLog.innerHTML = '';
    }
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/progress/useProgressBar.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useProgressBar",
    ()=>$723aca2821613fe7$export$ed5abd763a836edc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/filterDOMProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$label$2f$useLabel$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/label/useLabel.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$useNumberFormatter$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/i18n/useNumberFormatter.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$utils$2f$number$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/utils/number.mjs [app-ssr] (ecmascript)");
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $723aca2821613fe7$export$ed5abd763a836edc(props) {
    let { value: value = 0, minValue: minValue = 0, maxValue: maxValue = 100, valueLabel: valueLabel, isIndeterminate: isIndeterminate, formatOptions: formatOptions = {
        style: 'percent'
    } } = props;
    let domProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["filterDOMProps"])(props, {
        labelable: true
    });
    let { labelProps: labelProps, fieldProps: fieldProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$label$2f$useLabel$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLabel"])({
        ...props,
        // Progress bar is not an HTML input element so it
        // shouldn't be labeled by a <label> element.
        labelElementType: 'span'
    });
    value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$utils$2f$number$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clamp"])(value, minValue, maxValue);
    let range = maxValue - minValue;
    let percentage = range === 0 ? 0 : (value - minValue) / range;
    let formatter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$i18n$2f$useNumberFormatter$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useNumberFormatter"])(formatOptions);
    if (!isIndeterminate && !valueLabel) {
        let valueToFormat = formatOptions.style === 'percent' ? percentage : value;
        valueLabel = formatter.format(valueToFormat);
    }
    return {
        progressBarProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(domProps, {
            ...fieldProps,
            'aria-valuenow': isIndeterminate ? undefined : value,
            'aria-valuemin': minValue,
            'aria-valuemax': maxValue,
            'aria-valuetext': isIndeterminate ? undefined : valueLabel,
            role: 'progressbar'
        }),
        labelProps: labelProps
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/ssr/SSRProvider.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SSRProvider",
    ()=>$c7eafbbe1ea5834e$export$9f8ac96af4b1b2ae,
    "useIsSSR",
    ()=>$c7eafbbe1ea5834e$export$535bd6ca7f90a273,
    "useSSRSafeId",
    ()=>$c7eafbbe1ea5834e$export$619500959fc48b26
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // We must avoid a circular dependency with @react-aria/utils, and this useLayoutEffect is
// guarded by a check that it only runs on the client side.
// eslint-disable-next-line rsp-rules/use-layout-effect-rule
// Default context value to use in case there is no SSRProvider. This is fine for
// client-only apps. In order to support multiple copies of React Aria potentially
// being on the page at once, the prefix is set to a random number. SSRProvider
// will reset this to zero for consistency between server and client, so in the
// SSR case multiple copies of React Aria is not supported.
const $c7eafbbe1ea5834e$var$defaultContext = {
    prefix: String(Math.round(Math.random() * 10000000000)),
    current: 0
};
const $c7eafbbe1ea5834e$var$SSRContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createContext($c7eafbbe1ea5834e$var$defaultContext);
const $c7eafbbe1ea5834e$var$IsSSRContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createContext(false);
// This is only used in React < 18.
function $c7eafbbe1ea5834e$var$LegacySSRProvider(props) {
    let cur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($c7eafbbe1ea5834e$var$SSRContext);
    let counter = $c7eafbbe1ea5834e$var$useCounter(cur === $c7eafbbe1ea5834e$var$defaultContext);
    let [isSSR, setIsSSR] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    let value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            // If this is the first SSRProvider, start with an empty string prefix, otherwise
            // append and increment the counter.
            prefix: cur === $c7eafbbe1ea5834e$var$defaultContext ? '' : `${cur.prefix}-${counter}`,
            current: 0
        }), [
        cur,
        counter
    ]);
    // If on the client, and the component was initially server rendered,
    // then schedule a layout effect to update the component after hydration.
    if (typeof document !== 'undefined') // because the condition never changes after mounting.
    // oxlint-disable-next-line react/react-compiler, react-hooks/rules-of-hooks
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        // oxlint-disable-next-line react/react-compiler
        setIsSSR(false);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($c7eafbbe1ea5834e$var$SSRContext.Provider, {
        value: value
    }, /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($c7eafbbe1ea5834e$var$IsSSRContext.Provider, {
        value: isSSR
    }, props.children));
}
let $c7eafbbe1ea5834e$var$warnedAboutSSRProvider = false;
function $c7eafbbe1ea5834e$export$9f8ac96af4b1b2ae(props) {
    // oxlint-disable-next-line react/react-compiler
    if (typeof (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])['useId'] === 'function') {
        if (("TURBOPACK compile-time value", "development") !== 'test' && ("TURBOPACK compile-time value", "development") !== 'production' && !$c7eafbbe1ea5834e$var$warnedAboutSSRProvider) {
            console.warn('In React 18, SSRProvider is not necessary and is a noop. You can remove it from your app.');
            // oxlint-disable-next-line react/react-compiler
            $c7eafbbe1ea5834e$var$warnedAboutSSRProvider = true;
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).Fragment, null, props.children);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($c7eafbbe1ea5834e$var$LegacySSRProvider, props);
}
let $c7eafbbe1ea5834e$var$canUseDOM = Boolean(("TURBOPACK compile-time value", "undefined") !== 'undefined' && window.document && window.document.createElement);
let $c7eafbbe1ea5834e$var$componentIds = new WeakMap();
function $c7eafbbe1ea5834e$var$useCounter(isDisabled = false) {
    let ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($c7eafbbe1ea5834e$var$SSRContext);
    let ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // eslint-disable-next-line rsp-rules/pure-render
    // oxlint-disable-next-line react/react-compiler, rsp-rules/pure-render
    if (ref.current === null && !isDisabled) {
        // In strict mode, React renders components twice, and the ref will be reset to null on the second render.
        // This means our id counter will be incremented twice instead of once. This is a problem because on the
        // server, components are only rendered once and so ids generated on the server won't match the client.
        // In React 18, useId was introduced to solve this, but it is not available in older versions. So to solve this
        // we need to use some React internals to access the underlying Fiber instance, which is stable between renders.
        // This is exposed as ReactCurrentOwner in development, which is all we need since StrictMode only runs in development.
        // To ensure that we only increment the global counter once, we store the starting id for this component in
        // a weak map associated with the Fiber. On the second render, we reset the global counter to this value.
        // Since React runs the second render immediately after the first, this is safe.
        let currentOwner = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentOwner?.current;
        if (currentOwner) {
            let prevComponentValue = $c7eafbbe1ea5834e$var$componentIds.get(currentOwner);
            if (prevComponentValue == null) $c7eafbbe1ea5834e$var$componentIds.set(currentOwner, {
                id: ctx.current,
                state: currentOwner.memoizedState
            });
            else if (currentOwner.memoizedState !== prevComponentValue.state) {
                // On the second render, the memoizedState gets reset by React.
                // Reset the counter, and remove from the weak map so we don't
                // do this for subsequent useId calls.
                // oxlint-disable-next-line react/react-compiler
                ctx.current = prevComponentValue.id;
                $c7eafbbe1ea5834e$var$componentIds.delete(currentOwner);
            }
        }
        // eslint-disable-next-line rsp-rules/pure-render
        // oxlint-disable-next-line react/react-compiler, rsp-rules/pure-render
        ref.current = ++ctx.current;
    }
    // eslint-disable-next-line rsp-rules/pure-render
    // oxlint-disable-next-line react/react-compiler, rsp-rules/pure-render
    return ref.current;
}
function $c7eafbbe1ea5834e$var$useLegacySSRSafeId(defaultId) {
    let ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($c7eafbbe1ea5834e$var$SSRContext);
    // If we are rendering in a non-DOM environment, and there's no SSRProvider,
    // provide a warning to hint to the developer to add one.
    if (ctx === $c7eafbbe1ea5834e$var$defaultContext && !$c7eafbbe1ea5834e$var$canUseDOM && ("TURBOPACK compile-time value", "development") !== 'production') console.warn('When server rendering, you must wrap your application in an <SSRProvider> to ensure consistent ids are generated between the client and server.');
    let counter = $c7eafbbe1ea5834e$var$useCounter(!!defaultId);
    let prefix = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : `react-aria${ctx.prefix}`;
    return defaultId || `${prefix}-${counter}`;
}
function $c7eafbbe1ea5834e$var$useModernSSRSafeId(defaultId) {
    let id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).useId();
    let [didSSR] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])($c7eafbbe1ea5834e$export$535bd6ca7f90a273());
    let prefix = didSSR || ("TURBOPACK compile-time value", "development") === 'test' ? 'react-aria' : `react-aria${$c7eafbbe1ea5834e$var$defaultContext.prefix}`;
    return defaultId || `${prefix}-${id}`;
}
const $c7eafbbe1ea5834e$export$619500959fc48b26 = typeof (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])['useId'] === 'function' ? $c7eafbbe1ea5834e$var$useModernSSRSafeId : $c7eafbbe1ea5834e$var$useLegacySSRSafeId;
function $c7eafbbe1ea5834e$var$getSnapshot() {
    return false;
}
function $c7eafbbe1ea5834e$var$getServerSnapshot() {
    return true;
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function $c7eafbbe1ea5834e$var$subscribe(onStoreChange) {
    // noop
    return ()=>{};
}
function $c7eafbbe1ea5834e$export$535bd6ca7f90a273() {
    // In React 18, we can use useSyncExternalStore to detect if we're server rendering or hydrating.
    // oxlint-disable-next-line react/react-compiler
    if (typeof (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])['useSyncExternalStore'] === 'function') return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])['useSyncExternalStore']($c7eafbbe1ea5834e$var$subscribe, $c7eafbbe1ea5834e$var$getSnapshot, $c7eafbbe1ea5834e$var$getServerSnapshot);
    // oxlint-disable-next-line react/react-compiler, react-hooks/rules-of-hooks
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($c7eafbbe1ea5834e$var$IsSSRContext);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/toggle/useToggle.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useToggle",
    ()=>$876b6f32ca5a04c3$export$cbe85ee05b554577
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/filterDOMProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusable.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useFormReset$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useFormReset.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$form$2f$useFormValidation$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/form/useFormValidation.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$usePress$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/usePress.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useSlot$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useSlot.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$form$2f$useFormValidationState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/form/useFormValidationState.mjs [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $876b6f32ca5a04c3$export$cbe85ee05b554577(props, state, ref) {
    let { isDisabled: isDisabled = false, isReadOnly: isReadOnly = false, value: value, name: name, form: form, children: children, isRequired: isRequired, validationBehavior: validationBehavior = 'aria', 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledby, 'aria-describedby': ariaDescribedby, onPressStart: onPressStart, onPressEnd: onPressEnd, onPressChange: onPressChange, onPress: onPress, onPressUp: onPressUp, onClick: onClick } = props;
    // Create validation state here because it doesn't make sense to add to general useToggleState.
    let validationState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$form$2f$useFormValidationState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFormValidationState"])({
        ...props,
        value: state.isSelected
    });
    let { isInvalid: isInvalid, validationErrors: validationErrors, validationDetails: validationDetails } = validationState.displayValidation;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$form$2f$useFormValidation$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFormValidation"])(props, validationState, ref);
    let onChange = (e)=>{
        // since we spread props on label, onChange will end up there as well as in here.
        // so we have to stop propagation at the lowest level that we care about
        e.stopPropagation();
        state.setSelected((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e).checked);
    };
    let hasChildren = children != null;
    let hasAriaLabel = ariaLabel != null || ariaLabelledby != null;
    if (!hasChildren && !hasAriaLabel && ("TURBOPACK compile-time value", "development") !== 'production') console.warn('If you do not provide children, you must specify an aria-label for accessibility');
    // Handle press state for keyboard interactions and cases where labelProps is not used.
    let { pressProps: pressProps, isPressed: isPressed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$usePress$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePress"])({
        onPressStart: onPressStart,
        onPressEnd: onPressEnd,
        onPressChange: onPressChange,
        onPress: onPress,
        onPressUp: onPressUp,
        onClick: onClick,
        isDisabled: isDisabled
    });
    // Handle press state on the label.
    let [isLabelPressed, setLabelPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    let { pressProps: labelProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$usePress$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePress"])({
        onPressStart (e) {
            // Keyboard interactions are handled directly on the input.
            if (e.pointerType === 'keyboard' || e.pointerType === 'virtual') {
                e.continuePropagation();
                return;
            }
            onPressStart?.(e);
            onPressChange?.(true);
            setLabelPressed(true);
        },
        onPressEnd (e) {
            // Keyboard interactions are handled directly on the input.
            if (e.pointerType === 'keyboard' || e.pointerType === 'virtual') {
                e.continuePropagation();
                return;
            }
            onPressEnd?.(e);
            onPressChange?.(false);
            setLabelPressed(false);
        },
        onPressUp (e) {
            if (e.pointerType === 'keyboard' || e.pointerType === 'virtual') {
                e.continuePropagation();
                return;
            }
            onPressUp?.(e);
        },
        onClick: onClick,
        onPress (e) {
            if (e.pointerType === 'keyboard' || e.pointerType === 'virtual') {
                e.continuePropagation();
                return;
            }
            onPress?.(e);
            state.toggle();
            ref.current?.focus();
            // @ts-expect-error
            let { [(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$form$2f$useFormValidationState$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["privateValidationStateProp"])]: groupValidationState } = props;
            // oxlint-disable-next-line react/react-compiler
            let { commitValidation: commitValidation } = groupValidationState ? groupValidationState : validationState;
            commitValidation();
        },
        isDisabled: isDisabled || isReadOnly
    });
    let { focusableProps: focusableProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusable$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocusable"])(props, ref);
    let interactions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(pressProps, focusableProps);
    let domProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$filterDOMProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["filterDOMProps"])(props, {
        labelable: true
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useFormReset$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFormReset"])(ref, state.defaultSelected, state.setSelected);
    // Copied from useField because we don't want the label behavior that provides.
    let descriptionProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useSlot$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlotId2"])();
    let errorMessageProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useSlot$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlotId2"])();
    return {
        labelProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(labelProps, {
            onClick: (e)=>e.preventDefault()
        }),
        inputProps: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(domProps, {
            checked: state.isSelected,
            'aria-required': isRequired && validationBehavior === 'aria' || undefined,
            required: isRequired && validationBehavior === 'native',
            'aria-invalid': isInvalid || props.validationState === 'invalid' || undefined,
            'aria-errormessage': props['aria-errormessage'],
            'aria-controls': props['aria-controls'],
            'aria-readonly': isReadOnly || undefined,
            'aria-describedby': [
                descriptionProps.id,
                errorMessageProps.id,
                ariaDescribedby
            ].filter(Boolean).join(' ') || undefined,
            onChange: onChange,
            disabled: isDisabled,
            ...value == null ? {} : {
                value: value
            },
            name: name,
            form: form,
            type: 'checkbox',
            ...interactions
        }),
        descriptionProps: descriptionProps,
        errorMessageProps: errorMessageProps,
        isSelected: state.isSelected,
        isPressed: isPressed || isLabelPressed,
        isDisabled: isDisabled,
        isReadOnly: isReadOnly,
        isInvalid: isInvalid || props.validationState === 'invalid',
        validationErrors: validationErrors,
        validationDetails: validationDetails
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/chain.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "chain",
    ()=>$a4e76a5424781910$export$e08e3b67e392101e
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ /**
 * Calls all functions in the order they were chained with the same arguments.
 */ function $a4e76a5424781910$export$e08e3b67e392101e(...callbacks) {
    return (...args)=>{
        for (let callback of callbacks)if (typeof callback === 'function') callback(...args);
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addEvent",
    ()=>$d447af545b77c9f1$export$f531f92e2a15358f,
    "getOwnerDocument",
    ()=>$d447af545b77c9f1$export$b204af158042fbac,
    "getOwnerWindow",
    ()=>$d447af545b77c9f1$export$f21a1ffae260145a,
    "isDocument",
    ()=>$d447af545b77c9f1$export$62858bae88b53fd0,
    "isNode",
    ()=>$d447af545b77c9f1$export$8ee0fc9ee280b4ee,
    "isShadowRoot",
    ()=>$d447af545b77c9f1$export$af51f0f06c0f328a,
    "setStyle",
    ()=>$d447af545b77c9f1$export$37a5fde709c1db82
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $d447af545b77c9f1$export$b204af158042fbac = (target)=>{
    if ($d447af545b77c9f1$var$isWindow(target)) return target.document;
    if ($d447af545b77c9f1$export$62858bae88b53fd0(target)) return target;
    // @ts-expect-error Ensure safe access in SSR environments.
    return target?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined);
};
const $d447af545b77c9f1$export$f21a1ffae260145a = (target)=>{
    let ownerDocument = $d447af545b77c9f1$export$b204af158042fbac(target);
    // @ts-expect-error Ensure safe access in SSR environments.
    return ownerDocument?.defaultView ?? (("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : undefined);
};
function $d447af545b77c9f1$export$8ee0fc9ee280b4ee(value) {
    return value !== null && typeof value === 'object' && 'nodeType' in value && typeof value.nodeType === 'number';
}
/**
 * Type guard that checks if a value is a Window. Uses window self reference checks to
 * distinguish Window from other values.
 */ function $d447af545b77c9f1$var$isWindow(value) {
    return typeof value === 'object' && value != null && 'window' in value && value.window === value;
}
function $d447af545b77c9f1$export$62858bae88b53fd0(value) {
    return $d447af545b77c9f1$export$8ee0fc9ee280b4ee(value) && value.nodeType === 9;
}
function $d447af545b77c9f1$export$af51f0f06c0f328a(value) {
    // 11 = DOCUMENT_FRAGMENT_NODE
    return $d447af545b77c9f1$export$8ee0fc9ee280b4ee(value) && value.nodeType === 11 && 'host' in value;
}
function $d447af545b77c9f1$export$f531f92e2a15358f(target, event, listener, options) {
    if (listener == null || target == null) return ()=>{};
    let eventTargets = Array.isArray(target) ? target : [
        target
    ];
    for (let eventTarget of eventTargets)eventTarget.addEventListener(event, listener, options);
    return ()=>{
        for (let eventTarget of eventTargets)eventTarget.removeEventListener(event, listener, options);
    };
}
function $d447af545b77c9f1$export$37a5fde709c1db82(target, property, value, priority) {
    if (target == null) return ()=>{};
    let restore = new Array();
    let styleTargets = Array.isArray(target) ? target : [
        target
    ];
    for (let styleTarget of styleTargets){
        let initialValue = styleTarget.style.getPropertyValue(property);
        let initialPriority = styleTarget.style.getPropertyPriority(property);
        styleTarget.style.setProperty(property, value, priority);
        restore.unshift(()=>{
            if (initialValue) styleTarget.style.setProperty(property, initialValue, initialPriority);
            else styleTarget.style.removeProperty(property);
        });
    }
    return ()=>{
        for (let cleanup of restore)cleanup();
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/filterDOMProps.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "filterDOMProps",
    ()=>$8e9d2fae0ecb9001$export$457c3d6518dd4c6f
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $8e9d2fae0ecb9001$var$DOMPropNames = new Set([
    'id'
]);
const $8e9d2fae0ecb9001$var$labelablePropNames = new Set([
    'aria-label',
    'aria-labelledby',
    'aria-describedby',
    'aria-details'
]);
// See LinkDOMProps in dom.d.ts.
const $8e9d2fae0ecb9001$var$linkPropNames = new Set([
    'href',
    'hrefLang',
    'target',
    'rel',
    'download',
    'ping',
    'referrerPolicy'
]);
const $8e9d2fae0ecb9001$var$globalAttrs = new Set([
    'dir',
    'lang',
    'hidden',
    'inert',
    'translate',
    'suppressHydrationWarning'
]);
const $8e9d2fae0ecb9001$var$globalEvents = new Set([
    'onClick',
    'onAuxClick',
    'onContextMenu',
    'onDoubleClick',
    'onMouseDown',
    'onMouseEnter',
    'onMouseLeave',
    'onMouseMove',
    'onMouseOut',
    'onMouseOver',
    'onMouseUp',
    'onTouchCancel',
    'onTouchEnd',
    'onTouchMove',
    'onTouchStart',
    'onPointerDown',
    'onPointerMove',
    'onPointerUp',
    'onPointerCancel',
    'onPointerEnter',
    'onPointerLeave',
    'onPointerOver',
    'onPointerOut',
    'onGotPointerCapture',
    'onLostPointerCapture',
    'onScroll',
    'onWheel',
    'onAnimationStart',
    'onAnimationEnd',
    'onAnimationIteration',
    'onTransitionCancel',
    'onTransitionEnd',
    'onTransitionRun',
    'onTransitionStart'
]);
const $8e9d2fae0ecb9001$var$propRe = /^(data-.*)$/;
function $8e9d2fae0ecb9001$export$457c3d6518dd4c6f(props, opts = {}) {
    let { labelable: labelable, isLink: isLink, global: global, events: events = global, propNames: propNames } = opts;
    let filteredProps = {};
    for(const prop in props)if (Object.prototype.hasOwnProperty.call(props, prop) && ($8e9d2fae0ecb9001$var$DOMPropNames.has(prop) || labelable && $8e9d2fae0ecb9001$var$labelablePropNames.has(prop) || isLink && $8e9d2fae0ecb9001$var$linkPropNames.has(prop) || global && $8e9d2fae0ecb9001$var$globalAttrs.has(prop) || events && ($8e9d2fae0ecb9001$var$globalEvents.has(prop) || prop.endsWith('Capture') && $8e9d2fae0ecb9001$var$globalEvents.has(prop.slice(0, -7))) || propNames?.has(prop) || $8e9d2fae0ecb9001$var$propRe.test(prop))) filteredProps[prop] = props[prop];
    return filteredProps;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "focusWithoutScrolling",
    ()=>$1969ac565cfec8d0$export$de79e2c695e052f3
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $1969ac565cfec8d0$export$de79e2c695e052f3(element) {
    element.focus({
        preventScroll: true
    });
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/getMetaValue.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getMetaValue",
    ()=>$7096878c21af5e66$export$a929f3f93e2cc67e
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
;
/*
 * Copyright 2026 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $7096878c21af5e66$export$a929f3f93e2cc67e(key, doc) {
    let ownerWindow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(doc);
    let ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(doc);
    if (ownerDocument == null || ownerWindow == null) return;
    let content = undefined;
    let selector = `meta[name="${CSS.escape(key)}"], meta[property="${CSS.escape(key)}"]`;
    let meta = ownerDocument.querySelector(selector);
    if (meta && meta instanceof ownerWindow.HTMLMetaElement) {
        if (key === 'csp-nonce' && meta.nonce) content ??= meta.nonce || undefined;
        if (meta.content) content ??= meta.content || undefined;
    }
    if (key === 'csp-nonce') content ??= ownerWindow.__webpack_nonce__ || globalThis.__webpack_nonce__ || undefined;
    return content;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/getNonce.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getNonce",
    ()=>$2b2d34ff061957fb$export$2b85b721e524d74b,
    "resetNonceCache",
    ()=>$2b2d34ff061957fb$export$88b319273f3705b4
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$getMetaValue$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/getMetaValue.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
;
;
/*
 * Copyright 2026 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ let $2b2d34ff061957fb$var$nonceCache = new WeakMap();
function $2b2d34ff061957fb$export$88b319273f3705b4() {
    $2b2d34ff061957fb$var$nonceCache = new WeakMap();
}
function $2b2d34ff061957fb$export$2b85b721e524d74b(doc) {
    let ownerDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerDocument"])(doc);
    let nonce = $2b2d34ff061957fb$var$nonceCache.get(ownerDocument);
    nonce ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$getMetaValue$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getMetaValue"])('csp-nonce', ownerDocument);
    if (nonce !== undefined) $2b2d34ff061957fb$var$nonceCache.set(ownerDocument, nonce);
    return nonce;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isElementVisible.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isElementVisible",
    ()=>$ae77152785188400$export$e989c0fffaa6b27a
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
;
/*
 * Copyright 2021 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $ae77152785188400$var$supportsCheckVisibility = typeof Element !== 'undefined' && 'checkVisibility' in Element.prototype;
function $ae77152785188400$var$isStyleVisible(element) {
    const windowObject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(element);
    if (!(element instanceof windowObject.HTMLElement) && !(element instanceof windowObject.SVGElement)) return false;
    let { display: display, visibility: visibility } = element.style;
    let isVisible = display !== 'none' && visibility !== 'hidden' && visibility !== 'collapse';
    if (isVisible) {
        const { getComputedStyle: getComputedStyle } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(element);
        let { display: computedDisplay, visibility: computedVisibility } = getComputedStyle(element);
        isVisible = computedDisplay !== 'none' && computedVisibility !== 'hidden' && computedVisibility !== 'collapse';
    }
    return isVisible;
}
function $ae77152785188400$var$isAttributeVisible(element, childElement) {
    return !element.hasAttribute('hidden') && // Ignore HiddenSelect when tree walking.
    !element.hasAttribute('data-react-aria-prevent-focus') && (element.nodeName === 'DETAILS' && childElement && childElement.nodeName !== 'SUMMARY' ? element.hasAttribute('open') : true);
}
function $ae77152785188400$export$e989c0fffaa6b27a(element, childElement) {
    if ($ae77152785188400$var$supportsCheckVisibility) return element.checkVisibility({
        visibilityProperty: true
    }) && !element.closest('[data-react-aria-prevent-focus]');
    return element.nodeName !== '#comment' && $ae77152785188400$var$isStyleVisible(element) && $ae77152785188400$var$isAttributeVisible(element, childElement) && (!element.parentElement || $ae77152785188400$export$e989c0fffaa6b27a(element.parentElement, element));
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isFocusable.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isFocusable",
    ()=>$3b8b240c1bf84ab9$export$4c063cf1350e6fed,
    "isTabbable",
    ()=>$3b8b240c1bf84ab9$export$bebd5a1431fec25d
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isElementVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isElementVisible.mjs [app-ssr] (ecmascript)");
;
;
/*
 * Copyright 2025 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $3b8b240c1bf84ab9$var$focusableElements = [
    'input:not([disabled]):not([type=hidden])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'button:not([disabled])',
    'a[href]',
    'area[href]',
    'summary',
    'iframe',
    'object',
    'embed',
    'audio[controls]',
    'video[controls]',
    '[contenteditable]:not([contenteditable^="false"])',
    'permission'
];
const $3b8b240c1bf84ab9$var$FOCUSABLE_ELEMENT_SELECTOR = $3b8b240c1bf84ab9$var$focusableElements.join(':not([hidden]),') + ',[tabindex]:not([disabled]):not([hidden])';
$3b8b240c1bf84ab9$var$focusableElements.push('[tabindex]:not([tabindex="-1"]):not([disabled])');
const $3b8b240c1bf84ab9$var$TABBABLE_ELEMENT_SELECTOR = $3b8b240c1bf84ab9$var$focusableElements.join(':not([hidden]):not([tabindex="-1"]),');
function $3b8b240c1bf84ab9$export$4c063cf1350e6fed(element, options) {
    return element.matches($3b8b240c1bf84ab9$var$FOCUSABLE_ELEMENT_SELECTOR) && !$3b8b240c1bf84ab9$var$isInert(element) && (options?.skipVisibilityCheck || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isElementVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isElementVisible"])(element));
}
function $3b8b240c1bf84ab9$export$bebd5a1431fec25d(element) {
    return element.matches($3b8b240c1bf84ab9$var$TABBABLE_ELEMENT_SELECTOR) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$isElementVisible$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isElementVisible"])(element) && !$3b8b240c1bf84ab9$var$isInert(element);
}
function $3b8b240c1bf84ab9$var$isInert(element) {
    let node = element;
    while(node != null){
        if (node instanceof (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(node).HTMLElement && node.inert) return true;
        node = node.parentElement;
    }
    return false;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isVirtualClick",
    ()=>$b5c62b033c25b96d$export$60278871457622de,
    "isVirtualPointerEvent",
    ()=>$b5c62b033c25b96d$export$29bf1b5f2c56cf63
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/platform.mjs [app-ssr] (ecmascript)");
;
/*
 * Copyright 2022 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $b5c62b033c25b96d$export$60278871457622de(event) {
    // JAWS/NVDA with Firefox.
    if (event.pointerType === '' && event.isTrusted) return true;
    // Android TalkBack's detail value varies depending on the event listener providing the event so we have specific logic here instead
    // If pointerType is defined, event is from a click listener. For events from mousedown listener, detail === 0 is a sufficient check
    // to detect TalkBack virtual clicks.
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAndroid"])() && event.pointerType) return event.type === 'click' && event.buttons === 1;
    return event.detail === 0 && !event.pointerType;
}
function $b5c62b033c25b96d$export$29bf1b5f2c56cf63(event) {
    // If the pointer size is zero, then we assume it's from a screen reader.
    // Android TalkBack double tap will sometimes return a event with width and height of 1
    // and pointerType === 'mouse' so we need to check for a specific combination of event attributes.
    // Cannot use "event.pressure === 0" as the sole check due to Safari pointer events always returning pressure === 0
    // instead of .5, see https://bugs.webkit.org/show_bug.cgi?id=206216. event.pointerType === 'mouse' is to distingush
    // Talkback double tap from Windows Firefox touch screen press
    return !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAndroid"])() && event.width === 0 && event.height === 0 || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAndroid"])() && event.width === 1 && event.height === 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === 'mouse';
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "mergeProps",
    ()=>$bbaa08b3cd72f041$export$9d1611c77c2fe928
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$chain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/chain.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useId.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeRefs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeRefs.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $bbaa08b3cd72f041$export$9d1611c77c2fe928(...args) {
    // Start with a base clone of the first argument. This is a lot faster than starting
    // with an empty object and adding properties as we go.
    let result = {
        ...args[0]
    };
    for(let i = 1; i < args.length; i++){
        let props = args[i];
        for(let key in props){
            let a = result[key];
            let b = props[key];
            // Chain events
            if (typeof a === 'function' && typeof b === 'function' && // This is a lot faster than a regex.
            key[0] === 'o' && key[1] === 'n' && key.charCodeAt(2) >= /* 'A' */ 65 && key.charCodeAt(2) <= /* 'Z' */ 90) result[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$chain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chain"])(a, b);
            else if ((key === 'className' || key === 'UNSAFE_className') && typeof a === 'string' && typeof b === 'string') result[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(a, b);
            else if (key === 'id' && a && b) result.id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeIds"])(a, b);
            else if (key === 'ref' && a && b) result.ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeRefs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeRefs"])(a, b);
            else result[key] = b !== undefined ? b : a;
        }
    }
    return result;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeRefs.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "mergeRefs",
    ()=>$4064df0d6f9620e1$export$c9058316764c140e
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $4064df0d6f9620e1$export$c9058316764c140e(...refs) {
    if (refs.length === 1 && refs[0]) return refs[0];
    return (value)=>{
        let hasCleanup = false;
        const cleanups = refs.map((ref)=>{
            const cleanup = $4064df0d6f9620e1$var$setRef(ref, value);
            hasCleanup ||= typeof cleanup == 'function';
            return cleanup;
        });
        if (hasCleanup) return ()=>{
            cleanups.forEach((cleanup, i)=>{
                if (typeof cleanup === 'function') cleanup();
                else $4064df0d6f9620e1$var$setRef(refs[i], null);
            });
        };
    };
}
function $4064df0d6f9620e1$var$setRef(ref, value) {
    if (typeof ref === 'function') return ref(value);
    else if (ref != null) ref.current = value;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/openLink.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "RouterProvider",
    ()=>$caaf0dd3060ed57c$export$323e4fc2fa4753fb,
    "getSyntheticLinkProps",
    ()=>$caaf0dd3060ed57c$export$51437d503373d223,
    "handleLinkClick",
    ()=>$caaf0dd3060ed57c$export$13aea1a3cb5e3f1f,
    "openLink",
    ()=>$caaf0dd3060ed57c$export$95185d699e05d4d7,
    "shouldClientNavigate",
    ()=>$caaf0dd3060ed57c$export$efa8c9099e530235,
    "useLinkProps",
    ()=>$caaf0dd3060ed57c$export$7e924b3091a3bd18,
    "useRouter",
    ()=>$caaf0dd3060ed57c$export$9a302a45f65d0572,
    "useSyntheticLinkProps",
    ()=>$caaf0dd3060ed57c$export$bdc77b0c0a3a85d6
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/platform.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2023 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $caaf0dd3060ed57c$var$RouterContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])({
    isNative: true,
    open: $caaf0dd3060ed57c$var$openSyntheticLink,
    useHref: (href)=>href
});
function $caaf0dd3060ed57c$export$323e4fc2fa4753fb(props) {
    let { children: children, navigate: navigate, useHref: useHref } = props;
    let ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            isNative: false,
            open: (target, modifiers, href, routerOptions)=>{
                $caaf0dd3060ed57c$var$getSyntheticLink(target, (link)=>{
                    if ($caaf0dd3060ed57c$export$efa8c9099e530235(link, modifiers)) navigate(href, routerOptions);
                    else $caaf0dd3060ed57c$export$95185d699e05d4d7(link, modifiers);
                });
            },
            useHref: useHref || ((href)=>href)
        }), [
        navigate,
        useHref
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement($caaf0dd3060ed57c$var$RouterContext.Provider, {
        value: ctx
    }, children);
}
function $caaf0dd3060ed57c$export$9a302a45f65d0572() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])($caaf0dd3060ed57c$var$RouterContext);
}
function $caaf0dd3060ed57c$export$efa8c9099e530235(link, modifiers) {
    // Use getAttribute here instead of link.target. Firefox will default link.target to "_parent" when inside an iframe.
    let target = link.getAttribute('target');
    return (!target || target === '_self') && link.origin === location.origin && !link.hasAttribute('download') && !modifiers.metaKey && // open in new tab (mac)
    !modifiers.ctrlKey && // open in new tab (windows)
    !modifiers.altKey && // download
    !modifiers.shiftKey;
}
function $caaf0dd3060ed57c$export$95185d699e05d4d7(target, modifiers, setOpening = true) {
    let { metaKey: metaKey, ctrlKey: ctrlKey, altKey: altKey, shiftKey: shiftKey } = modifiers;
    // WebKit does not support firing click events with modifier keys, but does support keyboard events.
    // https://github.com/WebKit/WebKit/blob/c03d0ac6e6db178f90923a0a63080b5ca210d25f/Source/WebCore/html/HTMLAnchorElement.cpp#L184
    let event = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWebKit"])() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMac"])() && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$platform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isIPad"])() && ("TURBOPACK compile-time value", "development") !== 'test' ? new KeyboardEvent('keydown', {
        keyIdentifier: 'Enter',
        metaKey: metaKey,
        ctrlKey: ctrlKey,
        altKey: altKey,
        shiftKey: shiftKey
    }) : new MouseEvent('click', {
        metaKey: metaKey,
        ctrlKey: ctrlKey,
        altKey: altKey,
        shiftKey: shiftKey,
        detail: 1,
        bubbles: true,
        cancelable: true
    });
    $caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening = setOpening;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$focusWithoutScrolling$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["focusWithoutScrolling"])(target);
    target.dispatchEvent(event);
    $caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening = false;
}
// https://github.com/parcel-bundler/parcel/issues/8724
$caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening = false;
function $caaf0dd3060ed57c$var$getSyntheticLink(target, open) {
    if (target instanceof HTMLAnchorElement) open(target);
    else if (target.hasAttribute('data-href')) {
        let link = document.createElement('a');
        link.href = target.getAttribute('data-href');
        if (target.hasAttribute('data-target')) link.target = target.getAttribute('data-target');
        if (target.hasAttribute('data-rel')) link.rel = target.getAttribute('data-rel');
        if (target.hasAttribute('data-download')) link.download = target.getAttribute('data-download');
        if (target.hasAttribute('data-ping')) link.ping = target.getAttribute('data-ping');
        if (target.hasAttribute('data-referrer-policy')) link.referrerPolicy = target.getAttribute('data-referrer-policy');
        target.appendChild(link);
        open(link);
        target.removeChild(link);
    }
}
function $caaf0dd3060ed57c$var$openSyntheticLink(target, modifiers) {
    $caaf0dd3060ed57c$var$getSyntheticLink(target, (link)=>$caaf0dd3060ed57c$export$95185d699e05d4d7(link, modifiers));
}
function $caaf0dd3060ed57c$export$bdc77b0c0a3a85d6(props) {
    let router = $caaf0dd3060ed57c$export$9a302a45f65d0572();
    // oxlint-disable-next-line react/react-compiler
    const href = router.useHref(props.href ?? '');
    return {
        'data-href': props.href ? href : undefined,
        'data-target': props.target,
        'data-rel': props.rel,
        'data-download': props.download,
        'data-ping': props.ping,
        'data-referrer-policy': props.referrerPolicy
    };
}
function $caaf0dd3060ed57c$export$51437d503373d223(props) {
    return {
        'data-href': props.href,
        'data-target': props.target,
        'data-rel': props.rel,
        'data-download': props.download,
        'data-ping': props.ping,
        'data-referrer-policy': props.referrerPolicy
    };
}
function $caaf0dd3060ed57c$export$7e924b3091a3bd18(props) {
    let router = $caaf0dd3060ed57c$export$9a302a45f65d0572();
    // oxlint-disable-next-line react/react-compiler
    const href = router.useHref(props?.href ?? '');
    let linkProps = {};
    if (props) {
        for (let key of [
            'href',
            'target',
            'rel',
            'download',
            'ping',
            'referrerPolicy'
        ])if (key in props && props[key] !== undefined) linkProps[key] = key === 'href' ? href : props[key];
    }
    return linkProps;
}
function $caaf0dd3060ed57c$export$13aea1a3cb5e3f1f(e, router, href, routerOptions) {
    // If a custom router is provided, prevent default and forward if this link should client navigate.
    if (!router.isNative && e.currentTarget instanceof HTMLAnchorElement && e.currentTarget.href && // If props are applied to a router Link component, it may have already prevented default.
    !e.isDefaultPrevented() && $caaf0dd3060ed57c$export$efa8c9099e530235(e.currentTarget, e) && href) {
        e.preventDefault();
        router.open(e.currentTarget, e, href, routerOptions);
    }
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/platform.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isAndroid",
    ()=>$2add3ce32c6007eb$export$a11b0059900ceec8,
    "isAppleDevice",
    ()=>$2add3ce32c6007eb$export$e1865c3bedcd822b,
    "isChrome",
    ()=>$2add3ce32c6007eb$export$6446a186d09e379e,
    "isFirefox",
    ()=>$2add3ce32c6007eb$export$b7d78993b74f766d,
    "isIOS",
    ()=>$2add3ce32c6007eb$export$fedb369cb70207f1,
    "isIPad",
    ()=>$2add3ce32c6007eb$export$7bef049ce92e4224,
    "isIPhone",
    ()=>$2add3ce32c6007eb$export$186c6964ca17d99,
    "isMac",
    ()=>$2add3ce32c6007eb$export$9ac100e40613ea10,
    "isSafari",
    ()=>$2add3ce32c6007eb$export$95df08bae54cb4df,
    "isWebKit",
    ()=>$2add3ce32c6007eb$export$78551043582a6a98
]);
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $2add3ce32c6007eb$var$testUserAgent(re) {
    if ("TURBOPACK compile-time truthy", 1) return false;
    //TURBOPACK unreachable
    ;
    let brands;
}
function $2add3ce32c6007eb$var$testPlatform(re) {
    return ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : false;
}
function $2add3ce32c6007eb$var$cached(fn) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    let res = null;
    return ()=>{
        if (res == null) res = fn();
        return res;
    };
}
const $2add3ce32c6007eb$export$9ac100e40613ea10 = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$var$testPlatform(/^Mac/i);
});
const $2add3ce32c6007eb$export$186c6964ca17d99 = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$var$testPlatform(/^iPhone/i);
});
const $2add3ce32c6007eb$export$7bef049ce92e4224 = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$var$testPlatform(/^iPad/i) || // iPadOS 13 lies and says it's a Mac, but we can distinguish by detecting touch support.
    $2add3ce32c6007eb$export$9ac100e40613ea10() && navigator.maxTouchPoints > 1;
});
const $2add3ce32c6007eb$export$fedb369cb70207f1 = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$export$186c6964ca17d99() || $2add3ce32c6007eb$export$7bef049ce92e4224();
});
const $2add3ce32c6007eb$export$e1865c3bedcd822b = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$export$9ac100e40613ea10() || $2add3ce32c6007eb$export$fedb369cb70207f1();
});
const $2add3ce32c6007eb$export$78551043582a6a98 = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$var$testUserAgent(/AppleWebKit/i) && ($2add3ce32c6007eb$export$fedb369cb70207f1() || !$2add3ce32c6007eb$export$6446a186d09e379e());
});
const $2add3ce32c6007eb$export$95df08bae54cb4df = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$export$78551043582a6a98() && !$2add3ce32c6007eb$export$6446a186d09e379e() && !$2add3ce32c6007eb$export$b7d78993b74f766d();
});
const $2add3ce32c6007eb$export$6446a186d09e379e = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$var$testUserAgent(/Chrome|CriOS|CrMo/i);
});
const $2add3ce32c6007eb$export$a11b0059900ceec8 = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$var$testUserAgent(/Android/i);
});
const $2add3ce32c6007eb$export$b7d78993b74f766d = $2add3ce32c6007eb$var$cached(function() {
    return $2add3ce32c6007eb$var$testUserAgent(/(Firefox|FxiOS)/i);
});
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/runAfterTransition.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "runAfterTransition",
    ()=>$081cb5757e08788e$export$24490316f764c430
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)");
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // We store a global list of elements that are currently transitioning,
// mapped to a set of CSS properties that are transitioning for that element.
// This is necessary rather than a simple count of transitions because of browser
// bugs, e.g. Chrome sometimes fires both transitionend and transitioncancel rather
// than one or the other. So we need to track what's actually transitioning so that
// we can ignore these duplicate events.
const $081cb5757e08788e$var$transitionsByElement = new Map();
const $081cb5757e08788e$var$transitionCallbacks = new Set();
function $081cb5757e08788e$var$isTransitionEvent(event) {
    return 'propertyName' in event;
}
function $081cb5757e08788e$var$onTransitionStart(e) {
    let eventTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
    if (!$081cb5757e08788e$var$isTransitionEvent(e) || !eventTarget) return;
    // Add the transitioning property to the list for this element.
    let transitions = $081cb5757e08788e$var$transitionsByElement.get(eventTarget);
    if (!transitions) {
        transitions = new Set();
        $081cb5757e08788e$var$transitionsByElement.set(eventTarget, transitions);
        // The transitioncancel event must be registered on the element itself, rather than as a global
        // event. This enables us to handle when the node is deleted from the document while it is transitioning.
        // In that case, the cancel event would have nowhere to bubble to so we need to handle it directly.
        eventTarget.addEventListener('transitioncancel', $081cb5757e08788e$var$onTransitionEnd, {
            once: true
        });
    }
    transitions.add(e.propertyName);
}
function $081cb5757e08788e$var$onTransitionEnd(e) {
    let eventTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$shadowdom$2f$DOMFunctions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getEventTarget"])(e);
    if (!$081cb5757e08788e$var$isTransitionEvent(e) || !eventTarget) return;
    // Remove property from list of transitioning properties.
    let properties = $081cb5757e08788e$var$transitionsByElement.get(eventTarget);
    if (!properties) return;
    properties.delete(e.propertyName);
    // If empty, remove transitioncancel event, and remove the element from the list of transitioning elements.
    if (properties.size === 0) {
        eventTarget.removeEventListener('transitioncancel', $081cb5757e08788e$var$onTransitionEnd);
        $081cb5757e08788e$var$transitionsByElement.delete(eventTarget);
    }
    // If no transitioning elements, call all of the queued callbacks.
    if ($081cb5757e08788e$var$transitionsByElement.size === 0) for (let callback of $081cb5757e08788e$var$transitionCallbacks){
        callback(true);
        $081cb5757e08788e$var$transitionCallbacks.delete(callback);
    }
}
function $081cb5757e08788e$var$setupGlobalEvents() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addEvent"])(document, 'transitionrun', $081cb5757e08788e$var$onTransitionStart);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addEvent"])(document, 'transitionend', $081cb5757e08788e$var$onTransitionEnd);
}
/**
 * Cleans up any elements that are no longer in the document.
 * This is necessary because we can't rely on transitionend events to fire
 * for elements that are removed from the document while transitioning.
 */ function $081cb5757e08788e$var$cleanupDetachedElements() {
    for (const [eventTarget] of $081cb5757e08788e$var$transitionsByElement)// the explicit instanceof check, since it may be different in different contexts.
    if ('isConnected' in eventTarget && !eventTarget.isConnected) $081cb5757e08788e$var$transitionsByElement.delete(eventTarget);
}
if (typeof document !== 'undefined') {
    if (document.readyState !== 'loading') $081cb5757e08788e$var$setupGlobalEvents();
    else (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addEvent"])(document, 'DOMContentLoaded', $081cb5757e08788e$var$setupGlobalEvents);
}
function $081cb5757e08788e$export$24490316f764c430(fn) {
    // Wait one frame to see if an animation starts, e.g. a transition on mount.
    let frame = window.requestAnimationFrame(()=>{
        $081cb5757e08788e$var$cleanupDetachedElements();
        // If no transitions are running, call the function immediately.
        // Otherwise, add it to a list of callbacks to run at the end of the animation.
        if ($081cb5757e08788e$var$transitionsByElement.size === 0) return fn(false);
        $081cb5757e08788e$var$transitionCallbacks.add(fn);
    });
    return ()=>{
        window.cancelAnimationFrame(frame);
        $081cb5757e08788e$var$transitionCallbacks.delete(fn);
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getActiveElement",
    ()=>$23f2114a1b82827e$export$cd4e5573fbe2b576,
    "getEventTarget",
    ()=>$23f2114a1b82827e$export$e58f029f0fbfdb29,
    "getPropagationTargets",
    ()=>$23f2114a1b82827e$export$da7af4355d792141,
    "isFocusWithin",
    ()=>$23f2114a1b82827e$export$b4f377a2b6254582,
    "nodeContains",
    ()=>$23f2114a1b82827e$export$4282f70798064fe0
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/domHelpers.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$flags$2f$flags$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/flags/flags.mjs [app-ssr] (ecmascript)");
;
;
// Source: https://github.com/microsoft/tabster/blob/a89fc5d7e332d48f68d03b1ca6e344489d1c3898/src/Shadowdomize/DOMFunctions.ts#L16
/* eslint-disable rsp-rules/no-non-shadow-contains, rsp-rules/safe-event-target */ function $23f2114a1b82827e$export$4282f70798064fe0(node, otherNode) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$flags$2f$flags$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shadowDOM"])()) return otherNode && node ? node.contains(otherNode) : false;
    if (!node || !otherNode) return false;
    let currentNode = otherNode;
    while(currentNode != null){
        if (currentNode === node) return true;
        if (typeof currentNode.assignedElements !== 'function' && currentNode.assignedSlot?.parentNode) currentNode = currentNode.assignedSlot.parentNode;
        else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isShadowRoot"])(currentNode)) currentNode = currentNode.host;
        else currentNode = currentNode.parentNode;
    }
    return false;
}
const $23f2114a1b82827e$export$cd4e5573fbe2b576 = (doc = document)=>{
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$flags$2f$flags$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shadowDOM"])()) return doc.activeElement;
    let activeElement = doc.activeElement;
    while(activeElement && 'shadowRoot' in activeElement && activeElement.shadowRoot?.activeElement)activeElement = activeElement.shadowRoot.activeElement;
    return activeElement;
};
function $23f2114a1b82827e$export$e58f029f0fbfdb29(event) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$flags$2f$flags$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shadowDOM"])() && event.target instanceof Element && event.target.shadowRoot) {
        if ('composedPath' in event) return event.composedPath()[0] ?? null;
        else if ('composedPath' in event.nativeEvent) return event.nativeEvent.composedPath()[0] ?? null;
    }
    return event.target;
}
function $23f2114a1b82827e$export$da7af4355d792141(from, to) {
    // If `to` is coming from a ref, its type technically allows `null`.
    // In practice, this function will generally be called from within a useEffect.
    // If the ref has not resolved by that point, then a coding error has been made.
    // Better to return an empty array than `[window]`, which may appear to work
    // in the light DOM, but fail in the shadow DOM.
    if (to === null) return [];
    to = to ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(from);
    let targets = [
        to
    ];
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$stately$40$3$2e$51$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$flags$2f$flags$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shadowDOM"])() || !from || from === to) return targets;
    // The root `to` itself lives in. The event already reaches `to` once
    // it is inside this root, so we must NOT collect this root or anything above
    // it — only the shadow roots strictly between `refNode` and `to`.
    // `window` has no getRootNode; its boundary is the document, which the walk
    // reaches naturally (the document is not a ShadowRoot, so the loop exits).
    let toRoot = 'getRootNode' in to ? to.getRootNode() : null;
    let current = from.getRootNode() ?? null;
    while((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isShadowRoot"])(current) && current !== toRoot){
        // order shouldn't matter
        targets.push(current);
        current = current.host.getRootNode();
    }
    return targets;
}
function $23f2114a1b82827e$export$b4f377a2b6254582(node) {
    if (!node) return false;
    // Get the active element within the node's parent shadow root (or the document). Can return null.
    let root = node.getRootNode();
    let ownerWindow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$domHelpers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getOwnerWindow"])(node);
    if (!(root instanceof ownerWindow.Document || root instanceof ownerWindow.ShadowRoot)) return false;
    let activeElement = root.activeElement;
    // Check if the active element is within this node. These nodes are within the same shadow root.
    return activeElement != null && node.contains(activeElement);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useEffectEvent.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useEffectEvent",
    ()=>$fe16bffc7a557bf0$export$7f54fc3180508a52
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
/*
 * Copyright 2023 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // Use the earliest effect type possible. useInsertionEffect runs during the mutation phase,
// before all layout effects, but is available only in React 18 and later.
const $fe16bffc7a557bf0$var$useEarlyEffect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])['useInsertionEffect'] ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"]);
function $fe16bffc7a557bf0$export$7f54fc3180508a52(fn) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    $fe16bffc7a557bf0$var$useEarlyEffect(()=>{
        ref.current = fn;
    }, [
        fn
    ]);
    // @ts-ignore
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((...args)=>{
        const f = ref.current;
        return f?.(...args);
    }, []);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useFormReset.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useFormReset",
    ()=>$3274bf1495747a7b$export$5add1d006293d136
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useEffectEvent.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
/*
 * Copyright 2023 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $3274bf1495747a7b$export$5add1d006293d136(ref, initialValue, onReset) {
    let handleReset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useEffectEvent$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffectEvent"])((e)=>{
        if (onReset && !e.defaultPrevented) onReset(initialValue);
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let form = ref?.current?.form;
        // 'reset' does not compose across shadow DOM boundaries, but this listener is intentionally
        // scoped to this specific form element (not a global target), so shadow root propagation does
        // not apply here.
        // oxlint-disable-next-line rsp-rules/no-non-composing-event-listener
        form?.addEventListener('reset', handleReset);
        return ()=>{
            form?.removeEventListener('reset', handleReset);
        };
    }, [
        ref
    ]);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useGlobalListeners",
    ()=>$48a7d519b337145d$export$4eaf04e54aa8eed6
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $48a7d519b337145d$export$4eaf04e54aa8eed6() {
    let globalListeners = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    let addGlobalListener = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((eventTarget, type, listener, options)=>{
        // Make sure we remove the listener after it is called with the `once` option.
        let fn = options?.once ? (...args)=>{
            globalListeners.current.delete(listener);
            listener(...args);
        } : listener;
        globalListeners.current.set(listener, {
            type: type,
            eventTarget: eventTarget,
            fn: fn,
            options: options
        });
        eventTarget.addEventListener(type, fn, options);
    }, []);
    let removeGlobalListener = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((eventTarget, type, listener, options)=>{
        let fn = globalListeners.current.get(listener)?.fn || listener;
        eventTarget.removeEventListener(type, fn, options);
        globalListeners.current.delete(listener);
    }, []);
    let removeAllGlobalListeners = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        globalListeners.current.forEach((value, key)=>{
            removeGlobalListener(value.eventTarget, value.type, key, value.options);
        });
    }, [
        removeGlobalListener
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        return removeAllGlobalListeners;
    }, [
        removeAllGlobalListeners
    ]);
    return {
        addGlobalListener: addGlobalListener,
        removeGlobalListener: removeGlobalListener,
        removeAllGlobalListeners: removeAllGlobalListeners
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useId.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "idsUpdaterMap",
    ()=>$390e54f620492c70$export$d41a04c74483c6ef,
    "mergeIds",
    ()=>$390e54f620492c70$export$cd8c9cb68f842629,
    "useId",
    ()=>$390e54f620492c70$export$f680877a34711e37,
    "useSlotId",
    ()=>$390e54f620492c70$export$b4cc09c592e8fdb8
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$ssr$2f$SSRProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/ssr/SSRProvider.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useValueEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useValueEffect.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ // copied from SSRProvider.tsx to reduce exports, if needed again, consider sharing
let $390e54f620492c70$var$canUseDOM = Boolean(("TURBOPACK compile-time value", "undefined") !== 'undefined' && window.document && window.document.createElement);
let $390e54f620492c70$export$d41a04c74483c6ef = new Map();
// This allows us to clean up the idsUpdaterMap when the id is no longer used.
// Map is a strong reference, so unused ids wouldn't be cleaned up otherwise.
// This can happen in suspended components where mount/unmount is not called.
let $390e54f620492c70$var$registry;
if (typeof FinalizationRegistry !== 'undefined') $390e54f620492c70$var$registry = new FinalizationRegistry((heldValue)=>{
    $390e54f620492c70$export$d41a04c74483c6ef.delete(heldValue);
});
let $390e54f620492c70$var$registeredIds = new WeakMap();
function $390e54f620492c70$export$f680877a34711e37(defaultId) {
    let [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultId);
    let nextId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    let res = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$ssr$2f$SSRProvider$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSSRSafeId"])(value);
    let cleanupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // These are intentionally disabled the compiler, these functions just read the identity
    // of the ref, not the value inside current.
    // oxlint-disable-next-line react/react-compiler
    let registeredId = $390e54f620492c70$var$registeredIds.get(cleanupRef);
    if ($390e54f620492c70$var$registry && registeredId !== res) {
        if (registeredId != null) $390e54f620492c70$var$registry.unregister(cleanupRef);
        // oxlint-disable-next-line react/react-compiler
        $390e54f620492c70$var$registry.register(cleanupRef, res, cleanupRef);
        // oxlint-disable-next-line react/react-compiler
        $390e54f620492c70$var$registeredIds.set(cleanupRef, res);
    }
    if ($390e54f620492c70$var$canUseDOM) {
        const cacheIdRef = $390e54f620492c70$export$d41a04c74483c6ef.get(res);
        // oxlint-disable-next-line react/react-compiler
        if (cacheIdRef && !cacheIdRef.includes(nextId)) cacheIdRef.push(nextId);
        else $390e54f620492c70$export$d41a04c74483c6ef.set(res, [
            nextId
        ]);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        let r = res;
        return ()=>{
            // In Suspense, the cleanup function may be not called
            // when it is though, also remove it from the finalization registry.
            if ($390e54f620492c70$var$registry) {
                $390e54f620492c70$var$registry.unregister(cleanupRef);
                $390e54f620492c70$var$registeredIds.delete(cleanupRef);
            }
            $390e54f620492c70$export$d41a04c74483c6ef.delete(r);
        };
    }, [
        res
    ]);
    // This cannot cause an infinite loop because the ref is always cleaned up.
    // eslint-disable-next-line
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let newId = nextId.current;
        if (newId) setValue(newId);
        return ()=>{
            if (newId) nextId.current = null;
        };
    });
    return res;
}
function $390e54f620492c70$export$cd8c9cb68f842629(idA, idB) {
    if (idA === idB) return idA;
    let setIdsA = $390e54f620492c70$export$d41a04c74483c6ef.get(idA);
    if (setIdsA) {
        setIdsA.forEach((ref)=>ref.current = idB);
        return idB;
    }
    let setIdsB = $390e54f620492c70$export$d41a04c74483c6ef.get(idB);
    if (setIdsB) {
        setIdsB.forEach((ref)=>ref.current = idA);
        return idA;
    }
    return idB;
}
function $390e54f620492c70$export$b4cc09c592e8fdb8(depArray = []) {
    let id = $390e54f620492c70$export$f680877a34711e37();
    let [resolvedId, setResolvedId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useValueEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useValueEffect"])(id);
    let updateId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setResolvedId(function*() {
            yield id;
            yield document.getElementById(id) ? id : undefined;
        });
    // oxlint-disable-next-line react/react-compiler
    }, [
        id,
        setResolvedId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(updateId, [
        id,
        updateId,
        ...depArray
    ]);
    return resolvedId;
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLabels.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useLabels",
    ()=>$e8ac3c3f5d4bae7f$export$d6875122194c7b44
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useId.mjs [app-ssr] (ecmascript)");
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $e8ac3c3f5d4bae7f$export$d6875122194c7b44(props, defaultLabel) {
    let { id: id, 'aria-label': label, 'aria-labelledby': labelledBy } = props;
    // If there is both an aria-label and aria-labelledby,
    // combine them by pointing to the element itself.
    id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])(id);
    if (labelledBy && label) {
        let ids = new Set([
            id,
            ...labelledBy.trim().split(/\s+/)
        ]);
        labelledBy = [
            ...ids
        ].join(' ');
    } else if (labelledBy) labelledBy = labelledBy.trim().split(/\s+/).join(' ');
    // If no labels are provided, use the default
    if (!label && !labelledBy && defaultLabel) label = defaultLabel;
    return {
        id: id,
        'aria-label': label,
        'aria-labelledby': labelledBy
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useLayoutEffect",
    ()=>$c4867b2f328c2698$export$e5c5a5f917a5871c
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $c4867b2f328c2698$export$e5c5a5f917a5871c = typeof document !== 'undefined' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).useLayoutEffect : ()=>{};
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useObjectRef.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useObjectRef",
    ()=>$03e8ab2d84d7657a$export$4338b53315abf666
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
/*
 * Copyright 2021 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $03e8ab2d84d7657a$export$4338b53315abf666(ref) {
    const objRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cleanupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    const refEffect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((instance)=>{
        if (typeof ref === 'function') {
            const refCallback = ref;
            const refCleanup = refCallback(instance);
            return ()=>{
                if (typeof refCleanup === 'function') refCleanup();
                else refCallback(null);
            };
        } else if (ref) {
            // oxlint-disable-next-line react/react-compiler
            ref.current = instance;
            return ()=>{
                ref.current = null;
            };
        }
    }, [
        ref
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            get current () {
                return objRef.current;
            },
            set current (value){
                objRef.current = value;
                if (cleanupRef.current) {
                    cleanupRef.current();
                    cleanupRef.current = undefined;
                }
                if (value != null) cleanupRef.current = refEffect(value);
            }
        }), [
        refEffect
    ]);
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useSlot.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useSlot",
    ()=>$4c14b02d5228be26$export$9d4c57ee4c6ffdd8,
    "useSlotId2",
    ()=>$4c14b02d5228be26$export$ed2feabec4a533f4
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useId.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2026 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $4c14b02d5228be26$export$9d4c57ee4c6ffdd8(initialState = true) {
    // Initial state is typically based on the parent having an aria-label or aria-labelledby.
    // If it does, this value should be false so that we don't update the state and cause a rerender when we go through the layoutEffect
    let [hasSlot, setHasSlot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState);
    let hasRun = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    // A callback ref which will run when the slotted element mounts.
    // This should happen before the useLayoutEffect below.
    let ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((el)=>{
        hasRun.current = true;
        setHasSlot(!!el);
    }, []);
    // If the callback hasn't been called, then reset to false.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        if (!hasRun.current) setHasSlot(false);
    }, []);
    return [
        ref,
        hasSlot
    ];
}
function $4c14b02d5228be26$export$ed2feabec4a533f4(initialState = true) {
    let id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useId$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    let [ref, hasSlot] = $4c14b02d5228be26$export$9d4c57ee4c6ffdd8(initialState);
    return {
        id: hasSlot ? id : undefined,
        ref: ref
    };
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useSyncRef.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useSyncRef",
    ()=>$b7115c395c64f7b5$export$4debdb1a3f0fa79e
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)");
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $b7115c395c64f7b5$export$4debdb1a3f0fa79e(context, ref) {
    // oxlint-disable-next-line react/react-compiler
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        if (context && context.ref && ref) {
            // oxlint-disable-next-line react/react-compiler
            context.ref.current = ref.current;
            return ()=>{
                if (context.ref) context.ref.current = null;
            };
        }
    });
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useValueEffect.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useValueEffect",
    ()=>$1a716630a9e3a599$export$14d238f342723f25
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $1a716630a9e3a599$export$14d238f342723f25(defaultValue) {
    let [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultValue);
    // Keep an up to date copy of value in a ref so we can access the current value in the generator.
    // This allows us to maintain a stable queue function.
    let currValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(value);
    let effect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Store the function in a ref so we can always access the current version
    // which has the proper `value` in scope.
    let nextRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(()=>{
        if (!effect.current) return;
        // Run the generator to the next yield.
        let newValue = effect.current.next();
        // If the generator is done, reset the effect.
        if (newValue.done) {
            effect.current = null;
            return;
        }
        // If the value is the same as the current value,
        // then continue to the next yield. Otherwise,
        // set the value in state and wait for the next layout effect.
        if (currValue.current === newValue.value) nextRef.current();
        else setValue(newValue.value);
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$useLayoutEffect$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        currValue.current = value;
        // If there is an effect currently running, continue to the next yield.
        if (effect.current) nextRef.current();
    });
    let queue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((fn)=>{
        effect.current = fn(currValue.current);
        nextRef.current();
    }, [
        nextRef
    ]);
    return [
        value,
        queue
    ];
}
;
}),"[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/visually-hidden/VisuallyHidden.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "VisuallyHidden",
    ()=>$ea3928288112382f$export$439d29a4e110a164,
    "useVisuallyHidden",
    ()=>$ea3928288112382f$export$a966af930f325cab
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/utils/mergeProps.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusWithin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-aria@3.53.1_react-dom_1a30f2ca2601806f0657b69ca0e64537/node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_55ae744519733d1825eeddf0e04fdb70/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ const $ea3928288112382f$var$styles = {
    border: 0,
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: '1px',
    margin: '-1px',
    overflow: 'hidden',
    padding: 0,
    position: 'absolute',
    width: '1px',
    whiteSpace: 'nowrap'
};
function $ea3928288112382f$export$a966af930f325cab(props = {}) {
    let { style: style, isFocusable: isFocusable } = props;
    let [isFocused, setFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    let { focusWithinProps: focusWithinProps } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$interactions$2f$useFocusWithin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFocusWithin"])({
        isDisabled: !isFocusable,
        onFocusWithinChange: (val)=>setFocused(val)
    });
    // If focused, don't hide the element.
    let combinedStyles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (isFocused) return style;
        else if (style) return {
            ...$ea3928288112382f$var$styles,
            ...style
        };
        else return $ea3928288112382f$var$styles;
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        isFocused
    ]);
    return {
        visuallyHiddenProps: {
            ...focusWithinProps,
            style: combinedStyles
        }
    };
}
function $ea3928288112382f$export$439d29a4e110a164(props) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    let { children: children, elementType: Element = 'div', isFocusable: isFocusable, style: style, ...otherProps } = props;
    let { visuallyHiddenProps: visuallyHiddenProps } = $ea3928288112382f$export$a966af930f325cab(props);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_55ae744519733d1825eeddf0e04fdb70$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]).createElement(Element, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$aria$40$3$2e$53$2e$1_react$2d$dom_1a30f2ca2601806f0657b69ca0e64537$2f$node_modules$2f$react$2d$aria$2f$dist$2f$private$2f$utils$2f$mergeProps$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeProps"])(otherProps, visuallyHiddenProps), children);
}
;
})];})()

//# sourceMappingURL=1-vf_react-aria_dist_private_03ol8epkrmnfr._.js.map