/**
 *
 * STEPS for state management
 * Submit action
 * Handel action in reducer
 * Register Hear -> Reducer
 *
 *
 */

const { configureStore } = require("@reduxjs/toolkit");
const { authReducer } = require("./reducer/authReducer");
const { postReducer } = require("./reducer/postReducer");

module.exports.store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postReducer,
  },
});
