import Branch from "../models/Branch.js";

/**
 * @desc    Get all branches for the current user's organization
 * @route   GET /api/v1/branches
 * @access  Protected
 */
export const getBranches = async (req, res, next) => {
  try {
    if (!req.user.organization) {
      const error = new Error("User does not belong to any organization");
      error.status = 404;
      return next(error);
    }

    const branches = await Branch.find({ organization: req.user.organization })
      .populate("manager", "fullname username email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: branches.length,
      branches,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new branch for the current user's organization
 * @route   POST /api/v1/branches
 * @access  Protected
 */
export const createBranch = async (req, res, next) => {
  try {
    if (!req.user.organization) {
      const error = new Error("User does not belong to any organization");
      error.status = 404;
      return next(error);
    }

    const {
      name,
      branchType,
      address,
      location,
      receptionContact,
      fssaiLicenseNumber,
      manager,
    } = req.body;

    if (!name) {
      const error = new Error("Branch name is required");
      error.status = 400;
      return next(error);
    }

    const branch = await Branch.create({
      name,
      organization: req.user.organization,
      branchType: branchType || "Local",
      address: address || {},
      location: location || "",
      receptionContact: receptionContact || "",
      fssaiLicenseNumber: fssaiLicenseNumber || "Pending Application",
      manager: manager || undefined,
    });

    res.status(201).json({
      success: true,
      message: "Branch created successfully",
      branch,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing branch
 * @route   PUT /api/v1/branches/:id
 * @access  Protected
 */
export const updateBranch = async (req, res, next) => {
  try {
    if (!req.user.organization) {
      const error = new Error("User does not belong to any organization");
      error.status = 404;
      return next(error);
    }

    const branch = await Branch.findById(req.params.id);

    if (!branch) {
      const error = new Error("Branch not found");
      error.status = 404;
      return next(error);
    }

    // Verify the branch belongs to the requesting user's organization
    if (branch.organization.toString() !== req.user.organization.toString()) {
      const error = new Error("Not authorized to update this branch");
      error.status = 403;
      return next(error);
    }

    const {
      name,
      branchType,
      address,
      location,
      receptionContact,
      fssaiLicenseNumber,
      manager,
    } = req.body;

    if (name !== undefined) branch.name = name;
    if (branchType !== undefined) branch.branchType = branchType;
    if (address !== undefined) branch.address = { ...branch.address, ...address };
    if (location !== undefined) branch.location = location;
    if (receptionContact !== undefined) branch.receptionContact = receptionContact;
    if (fssaiLicenseNumber !== undefined) branch.fssaiLicenseNumber = fssaiLicenseNumber;
    if (manager !== undefined) branch.manager = manager || undefined;

    await branch.save();

    res.status(200).json({
      success: true,
      message: "Branch updated successfully",
      branch,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a branch
 * @route   DELETE /api/v1/branches/:id
 * @access  Protected
 */
export const deleteBranch = async (req, res, next) => {
  try {
    if (!req.user.organization) {
      const error = new Error("User does not belong to any organization");
      error.status = 404;
      return next(error);
    }

    const branch = await Branch.findById(req.params.id);

    if (!branch) {
      const error = new Error("Branch not found");
      error.status = 404;
      return next(error);
    }

    // Verify the branch belongs to the requesting user's organization
    if (branch.organization.toString() !== req.user.organization.toString()) {
      const error = new Error("Not authorized to delete this branch");
      error.status = 403;
      return next(error);
    }

    await branch.deleteOne();

    res.status(200).json({
      success: true,
      message: "Branch deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
