import {
  GET_BRANCHES_REQUEST,
  GET_BRANCHES_SUCCESS,
  GET_BRANCHES_FAIL,
  CREATE_BRANCH_REQUEST,
  CREATE_BRANCH_SUCCESS,
  CREATE_BRANCH_FAIL,
  UPDATE_BRANCH_REQUEST,
  UPDATE_BRANCH_SUCCESS,
  UPDATE_BRANCH_FAIL,
  DELETE_BRANCH_REQUEST,
  DELETE_BRANCH_SUCCESS,
  DELETE_BRANCH_FAIL,
} from "../actions/branchActions";

const initialState = {
  branches: [],
  loading: false,
  saving: false,
  error: null,
};

const branchReducer = (state = initialState, action) => {
  switch (action.type) {
    // ── Fetch ──────────────────────────────────────────────
    case GET_BRANCHES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case GET_BRANCHES_SUCCESS:
      return {
        ...state,
        loading: false,
        branches: action.payload,
        error: null,
      };

    case GET_BRANCHES_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // ── Create ─────────────────────────────────────────────
    case CREATE_BRANCH_REQUEST:
      return {
        ...state,
        saving: true,
        error: null,
      };

    case CREATE_BRANCH_SUCCESS:
      return {
        ...state,
        saving: false,
        branches: [action.payload, ...state.branches],
        error: null,
      };

    case CREATE_BRANCH_FAIL:
      return {
        ...state,
        saving: false,
        error: action.payload,
      };

    // ── Update ─────────────────────────────────────────────
    case UPDATE_BRANCH_REQUEST:
      return {
        ...state,
        saving: true,
        error: null,
      };

    case UPDATE_BRANCH_SUCCESS:
      return {
        ...state,
        saving: false,
        branches: state.branches.map((b) =>
          b._id === action.payload._id ? action.payload : b
        ),
        error: null,
      };

    case UPDATE_BRANCH_FAIL:
      return {
        ...state,
        saving: false,
        error: action.payload,
      };

    // ── Delete ─────────────────────────────────────────────
    case DELETE_BRANCH_REQUEST:
      return {
        ...state,
        saving: true,
        error: null,
      };

    case DELETE_BRANCH_SUCCESS:
      return {
        ...state,
        saving: false,
        branches: state.branches.filter((b) => b._id !== action.payload),
        error: null,
      };

    case DELETE_BRANCH_FAIL:
      return {
        ...state,
        saving: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default branchReducer;
