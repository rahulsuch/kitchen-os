import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  GitBranch,
  Plus,
  Pencil,
  Trash2,
  Phone,
  MapPin,
  ShieldCheck,
  RefreshCw,
  X,
  Building2,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  getBranchesAction,
  createBranchAction,
  updateBranchAction,
  deleteBranchAction,
} from "../../store/actions/branchActions";

// ─── Constants ───────────────────────────────────────────────────────────────
const BRANCH_TYPES = ["Headquarters", "Regional", "Local", "Cloud Kitchen"];

const EMPTY_FORM = {
  name: "",
  branchType: "Local",
  street: "",
  city: "",
  state: "",
  pincode: "",
  location: "",
  receptionContact: "",
  fssaiLicenseNumber: "",
};

// ─── Badge helper ─────────────────────────────────────────────────────────────
const branchTypeBadge = (type) => {
  switch (type) {
    case "Headquarters":
      return "badge-base badge-primary";
    case "Regional":
      return "badge-base badge-category";
    case "Cloud Kitchen":
      return "badge-base badge-success";
    default:
      return "badge-base"; // Local — neutral
  }
};

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, accent }) => (
  <div className="app-card flex-1 min-w-0 flex flex-col gap-1">
    <span
      className="text-2xl font-bold"
      style={{ color: accent || "var(--color-text-main)" }}
    >
      {value}
    </span>
    <span className="text-xs text-[var(--color-text-muted)] font-medium">{label}</span>
  </div>
);

// ─── Modal ────────────────────────────────────────────────────────────────────
const BranchModal = ({ editingBranch, saving, onClose, onSave }) => {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingBranch) {
      setForm({
        name: editingBranch.name || "",
        branchType: editingBranch.branchType || "Local",
        street: editingBranch.address?.street || "",
        city: editingBranch.address?.city || "",
        state: editingBranch.address?.state || "",
        pincode: editingBranch.address?.pincode || "",
        location: editingBranch.location || "",
        receptionContact: editingBranch.receptionContact || "",
        fssaiLicenseNumber:
          editingBranch.fssaiLicenseNumber === "Pending Application"
            ? ""
            : editingBranch.fssaiLicenseNumber || "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingBranch]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Branch name is required");
      return;
    }
    const payload = {
      name: form.name.trim(),
      branchType: form.branchType,
      address: {
        street: form.street,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
      },
      location: form.location,
      receptionContact: form.receptionContact,
      fssaiLicenseNumber: form.fssaiLicenseNumber.trim() || "Pending Application",
    };
    onSave(payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
    >
      <div className="app-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="p-2.5 rounded-xl"
              style={{
                backgroundColor: "var(--color-primary-subtle, #eff6ff)",
                color: "var(--color-primary)",
              }}
            >
              <GitBranch size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[var(--color-text-main)]">
                {editingBranch ? "Edit Branch" : "Add New Branch"}
              </h2>
              <p className="text-xs text-[var(--color-text-muted)]">
                {editingBranch ? "Update branch details below" : "Fill in the branch details"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name + Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-group">
              <label className="form-label">
                Branch Name <span style={{ color: "var(--color-critical)" }}>*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="e.g. MG Road Outlet"
                value={form.name}
                onChange={handleChange}
                className="input-control"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Branch Type</label>
              <select
                name="branchType"
                value={form.branchType}
                onChange={handleChange}
                className="select-control"
              >
                {BRANCH_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <p className="text-xs font-semibold text-[var(--color-text-muted)] mb-2 uppercase tracking-wider">
              Address
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group md:col-span-2">
                <label className="form-label">Street</label>
                <input
                  type="text"
                  name="street"
                  placeholder="e.g. 42, Brigade Road"
                  value={form.street}
                  onChange={handleChange}
                  className="input-control"
                />
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="e.g. Bengaluru"
                  value={form.city}
                  onChange={handleChange}
                  className="input-control"
                />
              </div>
              <div className="form-group">
                <label className="form-label">State</label>
                <input
                  type="text"
                  name="state"
                  placeholder="e.g. Karnataka"
                  value={form.state}
                  onChange={handleChange}
                  className="input-control"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  placeholder="e.g. 560001"
                  value={form.pincode}
                  onChange={handleChange}
                  className="input-control"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Location / Landmark</label>
                <input
                  type="text"
                  name="location"
                  placeholder="e.g. Opp. Forum Mall"
                  value={form.location}
                  onChange={handleChange}
                  className="input-control"
                />
              </div>
            </div>
          </div>

          {/* Contact & FSSAI */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-group">
              <label className="form-label">Reception Contact</label>
              <input
                type="text"
                name="receptionContact"
                placeholder="e.g. +91 98765 43210"
                value={form.receptionContact}
                onChange={handleChange}
                className="input-control"
              />
            </div>
            <div className="form-group">
              <label className="form-label">FSSAI License Number</label>
              <input
                type="text"
                name="fssaiLicenseNumber"
                placeholder="Leave blank if Pending"
                value={form.fssaiLicenseNumber}
                onChange={handleChange}
                className="input-control"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2 border-t border-[var(--color-border-subtle)]">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <ShieldCheck size={14} />
                  {editingBranch ? "Update Branch" : "Create Branch"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const BranchManagement = () => {
  const dispatch = useDispatch();
  const { branches, loading, saving } = useSelector((state) => state.branch);

  const [showModal, setShowModal] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);

  useEffect(() => {
    dispatch(getBranchesAction());
  }, [dispatch]);

  // ── Derived stats ──────────────────────────────────────────────────────────
  const fssaiRegistered = branches.filter(
    (b) => b.fssaiLicenseNumber && b.fssaiLicenseNumber !== "Pending Application"
  ).length;
  const fssaiPending = branches.length - fssaiRegistered;

  // ── Handlers ───────────────────────────────────────────────────────────────
  const openAddModal = () => {
    setEditingBranch(null);
    setShowModal(true);
  };

  const openEditModal = (branch) => {
    setEditingBranch(branch);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBranch(null);
  };

  const handleSave = async (formPayload) => {
    try {
      if (editingBranch) {
        await dispatch(updateBranchAction(editingBranch._id, formPayload));
        toast.success("Branch updated successfully!");
      } else {
        await dispatch(createBranchAction(formPayload));
        toast.success("Branch created successfully!");
      }
      closeModal();
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to save branch");
    }
  };

  const handleDelete = async (branch) => {
    if (!window.confirm(`Delete "${branch.name}"? This cannot be undone.`)) return;
    try {
      await dispatch(deleteBranchAction(branch._id));
      toast.success(`"${branch.name}" deleted`);
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to delete branch");
    }
  };

  // ── Loading State ─────────────────────────────────────────────────────────
  if (loading && branches.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center app-card">
        <div className="flex items-center gap-3 text-[var(--color-text-muted)]">
          <RefreshCw className="animate-spin text-[var(--color-primary)]" size={20} />
          <span className="text-sm font-medium">Loading branch offices...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* ── 1. HEADER ───────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 app-card">
        <div className="flex items-center gap-3.5">
          <div
            className="p-3 rounded-xl"
            style={{
              backgroundColor: "var(--color-primary-subtle, #eff6ff)",
              color: "var(--color-primary)",
              border: "1px solid color-mix(in srgb, var(--color-primary) 20%, transparent)",
            }}
          >
            <GitBranch size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[var(--color-text-main)]">Branch Offices</h1>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
              Manage all kitchen locations, FSSAI registrations, and branch contacts
            </p>
          </div>
        </div>
        <button onClick={openAddModal} className="btn-primary whitespace-nowrap">
          <Plus size={15} />
          Add Branch
        </button>
      </div>

      {/* ── 2. STATS ROW ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-4">
        <StatCard label="Total Branches" value={branches.length} accent="var(--color-primary)" />
        <StatCard
          label="FSSAI Registered"
          value={fssaiRegistered}
          accent="var(--color-success)"
        />
        <StatCard
          label="Pending FSSAI"
          value={fssaiPending}
          accent={fssaiPending > 0 ? "var(--color-warning)" : "var(--color-text-muted)"}
        />
      </div>

      {/* ── 3. BRANCH CARDS GRID ─────────────────────────────────────────── */}
      {branches.length === 0 ? (
        <div className="app-card flex flex-col items-center justify-center py-16 gap-4">
          <div
            className="p-4 rounded-2xl"
            style={{
              backgroundColor: "var(--color-surface-subtle)",
              color: "var(--color-text-muted)",
            }}
          >
            <Building2 size={32} />
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-[var(--color-text-main)] text-base">
              No branches yet
            </h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-1 max-w-xs">
              Add your first branch office to start tracking FSSAI compliance and location-level
              operations.
            </p>
          </div>
          <button onClick={openAddModal} className="btn-primary">
            <Plus size={14} />
            Add First Branch
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {branches.map((branch) => {
            const isPending =
              !branch.fssaiLicenseNumber ||
              branch.fssaiLicenseNumber === "Pending Application";

            return (
              <div key={branch._id} className="app-card flex flex-col gap-3">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-[var(--color-text-main)] text-sm leading-snug truncate">
                      {branch.name}
                    </h3>
                  </div>
                  <span className={branchTypeBadge(branch.branchType)} style={{ flexShrink: 0 }}>
                    {branch.branchType || "Local"}
                  </span>
                </div>

                {/* Location */}
                {(branch.address?.city || branch.address?.state) && (
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                    <MapPin size={12} style={{ flexShrink: 0 }} />
                    <span className="truncate">
                      {[branch.address.city, branch.address.state].filter(Boolean).join(", ")}
                    </span>
                  </div>
                )}

                {/* FSSAI */}
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    size={13}
                    style={{
                      color: isPending
                        ? "var(--color-warning)"
                        : "var(--color-success)",
                      flexShrink: 0,
                    }}
                  />
                  {isPending ? (
                    <span className="badge-base badge-warning text-[10px]">
                      Pending Application
                    </span>
                  ) : (
                    <span
                      className="text-xs font-mono text-[var(--color-text-muted)] truncate"
                      title={branch.fssaiLicenseNumber}
                    >
                      {branch.fssaiLicenseNumber}
                    </span>
                  )}
                </div>

                {/* Reception Contact */}
                {branch.receptionContact && (
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                    <Phone size={12} style={{ flexShrink: 0 }} />
                    <span>{branch.receptionContact}</span>
                  </div>
                )}

                {/* Divider + Actions */}
                <div
                  className="flex items-center justify-end gap-2 pt-2"
                  style={{ borderTop: "1px solid var(--color-border-subtle)" }}
                >
                  <button
                    onClick={() => openEditModal(branch)}
                    className="btn-secondary"
                    style={{ fontSize: "11px", padding: "4px 10px" }}
                  >
                    <Pencil size={11} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(branch)}
                    style={{
                      fontSize: "11px",
                      padding: "4px 10px",
                      color: "var(--color-critical)",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontWeight: 600,
                      borderRadius: "6px",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        "color-mix(in srgb, var(--color-critical) 10%, transparent)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "transparent")
                    }
                  >
                    <Trash2 size={11} />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── 4. MODAL ─────────────────────────────────────────────────────── */}
      {showModal && (
        <BranchModal
          editingBranch={editingBranch}
          saving={saving}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default BranchManagement;
