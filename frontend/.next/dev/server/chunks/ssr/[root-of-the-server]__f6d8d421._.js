module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/src/config/index.jsx [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

const { default: axios } = __turbopack_context__.r("[externals]/axios [external] (axios, cjs, [project]/node_modules/axios)");
module.exports.clientServer = axios.create({
    baseURL: "http://localhost:9080"
});
}),
"[project]/src/config/redux/action/authAction/index.js [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

const { clientServer } = __turbopack_context__.r("[project]/src/config/index.jsx [ssr] (ecmascript)");
const { createAsyncThunk } = __turbopack_context__.r("[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, cjs, [project]/node_modules/@reduxjs/toolkit)");
module.exports.loginUser = createAsyncThunk("user/login", async (user, thunkAPI)=>{
    try {
        const response = await clientServer.post("/login", {
            email: user.email,
            password: user.password
        });
        if (response.data.token) {
            localStorage.setItem("token", response.data.token);
        } else {
            return thunkAPI.rejectWithValue({
                message: "token not provided"
            });
        }
        return thunkAPI.fulfillWithValue(response.data.token);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data);
    }
});
module.exports.registerUser = createAsyncThunk("user/register", async (user, thunkAPI)=>{
    try {
        const response = await clientServer.post("/register", {
            username: user.username,
            password: user.password,
            email: user.email,
            name: user.name
        });
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data || "Registration failed");
    }
});
}),
"[project]/src/config/redux/reducer/authReducer/index.js [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

const { createSlice } = __turbopack_context__.r("[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, cjs, [project]/node_modules/@reduxjs/toolkit)");
const { loginUser, registerUser } = __turbopack_context__.r("[project]/src/config/redux/action/authAction/index.js [ssr] (ecmascript)");
const initialState = {
    user: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    loggedIn: false,
    message: "",
    profileFetched: false,
    connections: [],
    connectionRequest: []
};
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        reset: ()=>initialState,
        emptyMessage: (state)=>{
            state.message = "";
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(loginUser.pending, (state)=>{
            state.isLoading = true;
            state.message = "knocking the door...";
        }).addCase(loginUser.fulfilled, (state)=>{
            state.isLoading = false;
            state.loggedIn = true;
            state.isError = false;
            state.message = "Login is successful";
        }).addCase(loginUser.rejected, (state, action)=>{
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload?.message || "Login failed";
        }).addCase(registerUser.pending, (state)=>{
            state.isLoading = true;
            state.message = "Registering you...";
        }).addCase(registerUser.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.isError = false;
            state.message = action.payload?.message || "Registration successful, please login";
        }).addCase(registerUser.rejected, (state, action)=>{
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload?.message || action.payload || "All fields are required";
        });
    }
});
const { reset, emptyMessage } = authSlice.actions;
module.exports = {
    authReducer: authSlice.reducer,
    reset,
    emptyMessage
};
}),
"[project]/src/config/redux/store.js [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

/**
 *
 * STEPS for state management
 * Submit action
 * Handel action in reducer
 * Register Hear -> Reducer
 *
 *
 */ const { configureStore } = __turbopack_context__.r("[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, cjs, [project]/node_modules/@reduxjs/toolkit)");
const { authReducer } = __turbopack_context__.r("[project]/src/config/redux/reducer/authReducer/index.js [ssr] (ecmascript)");
module.exports.store = configureStore({
    reducer: {
        auth: authReducer,
        posts: postReducer
    }
});
}),
"[project]/src/pages/_app.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$redux$2f$store$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/redux/store.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__ = __turbopack_context__.i("[externals]/react-redux [external] (react-redux, esm_import, [project]/node_modules/react-redux)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function App({ Component, pageProps }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$redux__$5b$external$5d$__$28$react$2d$redux$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$redux$29$__["Provider"], {
            store: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$redux$2f$store$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["store"],
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Component, {
                ...pageProps
            }, void 0, false, {
                fileName: "[project]/src/pages/_app.js",
                lineNumber: 9,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/pages/_app.js",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, cjs, [project]/node_modules/@reduxjs/toolkit)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@reduxjs/toolkit-d78b51d95efcab45", () => require("@reduxjs/toolkit-d78b51d95efcab45"));

module.exports = mod;
}),
"[externals]/axios [external] (axios, cjs, [project]/node_modules/axios)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("axios-fc13683ac9a02a51", () => require("axios-fc13683ac9a02a51"));

module.exports = mod;
}),
"[externals]/react-redux [external] (react-redux, esm_import, [project]/node_modules/react-redux)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("react-redux-12eb2d2ff1e39a2b");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f6d8d421._.js.map