const { createSlice } = require("@reduxjs/toolkit");
const { reset } = require("../authReducer");
const {
  getAllPost,
  incrementLike,
  getAllComments,
} = require("../../action/postAction");

const initialState = {
  posts: [],
  isError: false,
  postFetched: false,
  isLoading: false,
  loggedIn: false,
  message: "",
  comments: [],
  postId: "",
};

const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    reset: () => initialState,
    resetPostId: (state) => {
      state.postId = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllPost.pending, (state) => {
        state.isLoading = true;
        state.message = "Fetching all the posts...";
      })
      .addCase(getAllPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.postFetched = true;
        state.posts = action.payload.posts.reverse();
      })
      .addCase(getAllPost.rejected, (state, action) => {
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload;
      })
      .addCase(incrementLike.fulfilled, (state, action) => {
        const updatedPost = action.payload.post;

        const index = state.posts.findIndex(
          (post) => post._id === updatedPost._id
        );

        if (index !== -1) {
          state.posts[index].likes = updatedPost.likes;
        }
      })
      .addCase(incrementLike.pending, (state, action) => {
        const post = state.posts.find((p) => p._id === action.meta.arg.post_id);
        if (post) {
          post.likes += 1;
        }
      })
      .addCase(incrementLike.rejected, (state, action) => {
        const post = state.posts.find((p) => p._id === action.meta.arg.post_id);
        if (post) {
          post.likes -= 1;
        }
      })
      .addCase(getAllComments.fulfilled, (state, action) => {
        state.postId = action.payload.post_id;
        state.comments = action.payload.comments;
      });
  },
});

const { resetPostId } = postSlice.actions;

module.exports = {
  postReducer: postSlice.reducer,
  reset,
  resetPostId,
};
