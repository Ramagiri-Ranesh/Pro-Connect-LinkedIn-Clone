module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/src/config/redux/reducer/authReducer/index.js [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

const e = new Error("Could not parse module '[project]/src/config/redux/reducer/authReducer/index.js'\n\nExpected ',', got 'all_profiles_fetched'");
e.code = 'MODULE_UNPARSABLE';
throw e;
}),
"[project]/src/config/index.jsx [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

const { default: axios } = __turbopack_context__.r("[externals]/axios [external] (axios, cjs, [project]/node_modules/axios)");
module.exports.BASE_URL = "http://localhost:9080";
module.exports.clientServer = axios.create({
    baseURL: /*TURBOPACK member replacement*/ __turbopack_context__.e.BASE_URL
});
}),
"[project]/src/config/redux/action/postAction/index.js [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

const { clientServer } = __turbopack_context__.r("[project]/src/config/index.jsx [ssr] (ecmascript)");
const { createAsyncThunk } = __turbopack_context__.r("[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, cjs, [project]/node_modules/@reduxjs/toolkit)");
module.exports.getAllPost = createAsyncThunk("post/getAllPosts", async (_, thunkAPI)=>{
    try {
        const response = await clientServer.get("/posts");
        return thunkAPI.fulfillWithValue(response.data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.value);
    }
});
module.exports.createPost = createAsyncThunk("post/createPost", async (userData, thunkAPI)=>{
    const { file, body } = userData;
    try {
        const formData = new FormData();
        formData.append("token", localStorage.getItem("token"));
        formData.append("body", body);
        formData.append("media", file);
        const response = await clientServer.post("/post", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        if (response.status === 200) {
            return thunkAPI.fulfillWithValue("post uploaded");
        } else {
            return thunkAPI.rejectWithValue("post not uploaded");
        }
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.value);
    }
});
module.exports.deletePost = createAsyncThunk("post/deletePost", async (post_id, thunkAPI)=>{
    try {
        const response = await clientServer.delete("/delete_post", {
            data: {
                token: localStorage.getItem("token"),
                post_id: post_id.post_id
            }
        });
        return thunkAPI.fulfillWithValue(response.data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.value);
    }
});
module.exports.incrementLike = createAsyncThunk("post/incrementLikes", async (post, thunkAPI)=>{
    try {
        const response = await clientServer.post("/increment_likes", {
            post_id: post.post_id
        });
        return thunkAPI.fulfillWithValue(response.data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data);
    }
});
module.exports.getAllComments = createAsyncThunk("post/getAllComments", async (postData, thunkAPI)=>{
    try {
        const response = await clientServer.get("/get_comments", {
            params: {
                post_id: postData.post_id
            }
        });
        return thunkAPI.fulfillWithValue({
            comments: response.data,
            post_id: postData.post_id
        });
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data);
    }
});
module.exports.postComment = createAsyncThunk("post/postComment", async (commentData, thunkAPI)=>{
    try {
        const response = await clientServer.post("/comment_post", {
            token: localStorage.getItem("token"),
            post_id: commentData.post_id,
            commentBody: commentData.body
        });
        return thunkAPI.fulfillWithValue(response.data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data);
    }
});
}),
"[project]/src/config/redux/reducer/postReducer/index.js [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

const { createSlice } = __turbopack_context__.r("[externals]/@reduxjs/toolkit [external] (@reduxjs/toolkit, cjs, [project]/node_modules/@reduxjs/toolkit)");
const { reset } = __turbopack_context__.r("[project]/src/config/redux/reducer/authReducer/index.js [ssr] (ecmascript)");
const { getAllPost, incrementLike, getAllComments } = __turbopack_context__.r("[project]/src/config/redux/action/postAction/index.js [ssr] (ecmascript)");
const initialState = {
    posts: [],
    isError: false,
    postFetched: false,
    isLoading: false,
    loggedIn: false,
    message: "",
    comments: [],
    postId: ""
};
const postSlice = createSlice({
    name: "post",
    initialState,
    reducers: {
        reset: ()=>initialState,
        resetPostId: (state)=>{
            state.postId = "";
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(getAllPost.pending, (state)=>{
            state.isLoading = true;
            state.message = "Fetching all the posts...";
        }).addCase(getAllPost.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.isError = false;
            state.postFetched = true;
            state.posts = action.payload.posts.reverse();
        }).addCase(getAllPost.rejected, (state, action)=>{
            state.isError = true;
            state.isLoading = false;
            state.message = action.payload;
        }).addCase(incrementLike.fulfilled, (state, action)=>{
            const updatedPost = action.payload.post;
            const index = state.posts.findIndex((post)=>post._id === updatedPost._id);
            if (index !== -1) {
                state.posts[index].likes = updatedPost.likes;
            }
        }).addCase(incrementLike.pending, (state, action)=>{
            const post = state.posts.find((p)=>p._id === action.meta.arg.post_id);
            if (post) {
                post.likes += 1;
            }
        }).addCase(incrementLike.rejected, (state, action)=>{
            const post = state.posts.find((p)=>p._id === action.meta.arg.post_id);
            if (post) {
                post.likes -= 1;
            }
        }).addCase(getAllComments.fulfilled, (state, action)=>{
            state.postId = action.payload.post_id;
            state.comments = action.payload.comments;
        });
    }
});
const { resetPostId } = postSlice.actions;
module.exports = {
    postReducer: postSlice.reducer,
    reset,
    resetPostId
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
const { postReducer } = __turbopack_context__.r("[project]/src/config/redux/reducer/postReducer/index.js [ssr] (ecmascript)");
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

//# sourceMappingURL=%5Broot-of-the-server%5D__d564bab6._.js.map