import apiClient from "../api";

// Action Types (defined locally to keep the actions file self-contained)
export const GET_BRANCHES_REQUEST = "GET_BRANCHES_REQUEST";
export const GET_BRANCHES_SUCCESS = "GET_BRANCHES_SUCCESS";
export const GET_BRANCHES_FAIL = "GET_BRANCHES_FAIL";

export const CREATE_BRANCH_REQUEST = "CREATE_BRANCH_REQUEST";
export const CREATE_BRANCH_SUCCESS = "CREATE_BRANCH_SUCCESS";
export const CREATE_BRANCH_FAIL = "CREATE_BRANCH_FAIL";

export const UPDATE_BRANCH_REQUEST = "UPDATE_BRANCH_REQUEST";
export const UPDATE_BRANCH_SUCCESS = "UPDATE_BRANCH_SUCCESS";
export const UPDATE_BRANCH_FAIL = "UPDATE_BRANCH_FAIL";

export const DELETE_BRANCH_REQUEST = "DELETE_BRANCH_REQUEST";
export const DELETE_BRANCH_SUCCESS = "DELETE_BRANCH_SUCCESS";
export const DELETE_BRANCH_FAIL = "DELETE_BRANCH_FAIL";

/**
 * Fetch all branches for the authenticated user's organization
 */
export const getBranchesAction = () => async (dispatch) => {
  try {
    dispatch({ type: GET_BRANCHES_REQUEST });
    const response = await apiClient.get("/api/v1/branches");
    dispatch({
      type: GET_BRANCHES_SUCCESS,
      payload: response.data.branches,
    });
    return response.data.branches;
  } catch (error) {
    const errorMsg =
      typeof error === "string"
        ? error
        : error.response?.data?.message || error.message || "Failed to load branches";
    dispatch({ type: GET_BRANCHES_FAIL, payload: errorMsg });
    throw error;
  }
};

/**
 * Create a new branch
 */
export const createBranchAction = (formData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_BRANCH_REQUEST });
    const response = await apiClient.post("/api/v1/branches", formData);
    dispatch({
      type: CREATE_BRANCH_SUCCESS,
      payload: response.data.branch,
    });
    return response.data.branch;
  } catch (error) {
    const errorMsg =
      typeof error === "string"
        ? error
        : error.response?.data?.message || error.message || "Failed to create branch";
    dispatch({ type: CREATE_BRANCH_FAIL, payload: errorMsg });
    throw error;
  }
};

/**
 * Update an existing branch by ID
 */
export const updateBranchAction = (id, formData) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_BRANCH_REQUEST });
    const response = await apiClient.put(`/api/v1/branches/${id}`, formData);
    dispatch({
      type: UPDATE_BRANCH_SUCCESS,
      payload: response.data.branch,
    });
    return response.data.branch;
  } catch (error) {
    const errorMsg =
      typeof error === "string"
        ? error
        : error.response?.data?.message || error.message || "Failed to update branch";
    dispatch({ type: UPDATE_BRANCH_FAIL, payload: errorMsg });
    throw error;
  }
};

/**
 * Delete a branch by ID
 */
export const deleteBranchAction = (id) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_BRANCH_REQUEST });
    await apiClient.delete(`/api/v1/branches/${id}`);
    dispatch({
      type: DELETE_BRANCH_SUCCESS,
      payload: id,
    });
  } catch (error) {
    const errorMsg =
      typeof error === "string"
        ? error
        : error.response?.data?.message || error.message || "Failed to delete branch";
    dispatch({ type: DELETE_BRANCH_FAIL, payload: errorMsg });
    throw error;
  }
};
