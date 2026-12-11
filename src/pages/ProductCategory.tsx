import React, { useEffect, useState } from "react";
import { categorydata } from "../redux/product/productCategorySlice";
import { weightunit } from "../redux/product/weightunitSlice";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../redux/store";
import axiosInstance from "../apiinstance/apiUrl";
import {
  Tag,
  Scale,
  Plus,
  Search,
  Trash2,
  RefreshCw,
  Calendar,
  Layers,
  X,
  Grid,
  AlertTriangle,
} from "lucide-react";

export default function ProductCategory() {
  const dispatch = useAppDispatch();

  const { productCategory } = useAppSelector((state: any) => state.productcategory);
  const { weightunitdata } = useAppSelector((state: any) => state.weightunit);

  const [category, setCategory] = useState("");
  const [weightunitnew, setWeightUnitnew] = useState("");
  const [weightUnits, setWeightUnits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [weightLoading, setWeightLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Search filter states
  const [categorySearch, setCategorySearch] = useState("");
  const [weightSearch, setWeightSearch] = useState("");

  // View state tab: 'all' | 'categories' | 'units'
  const [activeTab, setActiveTab] = useState<"all" | "categories" | "units">("all");

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    type: "category" | "unit";
    id: string;
    name: string;
  }>({
    isOpen: false,
    type: "category",
    id: "",
    name: "",
  });
  const [isDeleting, setIsDeleting] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        dispatch(categorydata()),
        dispatch(weightunit()),
      ]);
      toast.success("Data refreshed successfully");
    } catch {
      dispatch(categorydata());
      dispatch(weightunit());
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  const addingCategory = async () => {
    if (!category.trim()) {
      toast.warning("Please enter a category name");
      return;
    }
    try {
      setLoading(true);
      await axiosInstance.post("/admin/category", { categoryname: category.trim() });
      await dispatch(categorydata());
      setCategory("");
      toast.success(`Successfully added category "${category.trim()}"`);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong adding category");
    } finally {
      setLoading(false);
    }
  };

  const categoryDelete = async (itemId: string) => {
    try {
      setIsDeleting(true);
      await axiosInstance.delete(`/admin/category/${itemId}`);
      await dispatch(categorydata());
      toast.success("Category deleted successfully");
      closeDeleteModal();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to delete category");
    } finally {
      setIsDeleting(false);
    }
  };

  const addingWeightunit = async () => {
    if (!weightunitnew.trim()) {
      toast.warning("Please enter a weight unit name");
      return;
    }
    try {
      setWeightLoading(true);
      await axiosInstance.post("/products/addunit", { weightunitname: weightunitnew.trim() });
      await dispatch(weightunit());
      setWeightUnitnew("");
      toast.success(`Successfully added unit "${weightunitnew.trim()}"`);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong adding weight unit");
    } finally {
      setWeightLoading(false);
    }
  };

  const weightUnitDelete = async (itemId: string) => {
    try {
      setIsDeleting(true);
      await axiosInstance.delete(`/products/addunit/${itemId}`);
      await dispatch(weightunit());
      toast.success("Weight unit deleted successfully");
      closeDeleteModal();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to delete weight unit");
    } finally {
      setIsDeleting(false);
    }
  };

  const openDeleteModal = (type: "category" | "unit", id: string, name: string) => {
    setDeleteModal({ isOpen: true, type, id, name });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, type: "category", id: "", name: "" });
  };

  const handleConfirmDelete = () => {
    if (deleteModal.type === "category") {
      categoryDelete(deleteModal.id);
    } else {
      weightUnitDelete(deleteModal.id);
    }
  };

  useEffect(() => {
    setWeightUnits(weightunitdata || []);
  }, [weightunitdata]);

  useEffect(() => {
    dispatch(categorydata());
    dispatch(weightunit());
  }, [dispatch]);

  // Filtered lists
  const filteredCategories = (productCategory || []).filter((item: any) =>
    (item.prouctCategory || item.categoryname || "")
      .toLowerCase()
      .includes(categorySearch.toLowerCase())
  );

  const filteredWeightUnits = (weightUnits || []).filter((item: any) =>
    (item.weightunit || item.weightunitname || "")
      .toLowerCase()
      .includes(weightSearch.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen space-y-3">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 p-6 sm:p-8 text-white shadow-xl shadow-emerald-950/10">
        <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4 text-emerald-300" />
              <span>Inventory Configuration</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-1" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Product Categories & Weight Units
            </h1>
            <p className="text-emerald-100/80 text-sm mt-1 max-w-xl">
              Organize product catalog categories and measurement standards for store management.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 active:scale-95 text-white rounded-xl text-sm font-medium backdrop-blur-sm border border-white/15 transition-all shadow-sm cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/15">
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <div className="p-3 bg-emerald-500/20 text-emerald-300 rounded-xl">
              <Tag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-emerald-200 font-medium uppercase tracking-wider">Total Categories</p>
              <p className="text-2xl font-bold text-white mt-0.5">{productCategory?.length || 0}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <div className="p-3 bg-teal-500/20 text-teal-300 rounded-xl">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-teal-200 font-medium uppercase tracking-wider">Total Weight Units</p>
              <p className="text-2xl font-bold text-white mt-0.5">{weightUnits?.length || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* View Filter Tabs */}
      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit border border-slate-200">
        <button
          onClick={() => setActiveTab("all")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "all"
            ? "bg-white text-slate-800 shadow-sm"
            : "text-slate-600 hover:text-slate-900"
            }`}
        >
          <Grid className="w-4 h-4" />
          <span>All Management</span>
        </button>
        <button
          onClick={() => setActiveTab("categories")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "categories"
            ? "bg-emerald-700 text-white shadow-sm"
            : "text-slate-600 hover:text-slate-900"
            }`}
        >
          <Tag className="w-4 h-4" />
          <span>Categories ({productCategory?.length || 0})</span>
        </button>
        <button
          onClick={() => setActiveTab("units")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "units"
            ? "bg-teal-700 text-white shadow-sm"
            : "text-slate-600 hover:text-slate-900"
            }`}
        >
          <Scale className="w-4 h-4" />
          <span>Weight Units ({weightUnits?.length || 0})</span>
        </button>
      </div>

      {/* Grid Layout for Sections */}
      <div
        className={`grid gap-3 ${activeTab === "all" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
          }`}
      >
        {/* ================= PRODUCT CATEGORIES CARD ================= */}
        {(activeTab === "all" || activeTab === "categories") && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 flex flex-col justify-between transition-all hover:shadow-md">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100">
                    <Tag className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">Product Categories</h2>
                    <p className="text-xs text-slate-500">Manage item category names</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 font-semibold text-xs rounded-full border border-emerald-200/60">
                  {productCategory?.length || 0} Listed
                </span>
              </div>

              {/* Add Input Form */}
              <div className="mt-5 space-y-3">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">
                  Add New Category
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="e.g. Grocery, Vegetables, Beverages..."
                      className="w-full h-11 pl-4 pr-4 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm text-slate-800 placeholder:text-slate-400 bg-slate-50/50 transition-all"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addingCategory()}
                      disabled={loading}
                    />
                  </div>
                  <button
                    className="h-11 px-6 bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-semibold text-sm rounded-xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    onClick={addingCategory}
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    <span>{loading ? "Adding..." : "Add Now"}</span>
                  </button>
                </div>
              </div>

              {/* Table Top Toolbar (Search) */}
              <div className="mt-6 mb-4 flex items-center justify-between gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search category name..."
                    className="w-full h-9 pl-9 pr-8 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:border-emerald-500 focus:bg-white transition-all text-slate-700 placeholder:text-slate-400"
                    value={categorySearch}
                    onChange={(e) => setCategorySearch(e.target.value)}
                  />
                  {categorySearch && (
                    <button
                      onClick={() => setCategorySearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 text-slate-600 font-semibold text-xs border-b border-slate-200">
                      <th className="py-3 px-4 w-16 text-center">Sl.</th>
                      <th className="py-3 px-4">Category Name</th>
                      <th className="py-3 px-4 w-32">Added Date</th>
                      <th className="py-3 px-4 w-24 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredCategories.length > 0 ? (
                      filteredCategories.map((item: any, index: number) => {
                        const catName = item.prouctCategory || item.categoryname || "Unnamed";
                        return (
                          <tr
                            key={item._id || index}
                            className="hover:bg-emerald-50/40 transition-colors group"
                          >
                            <td className="py-3.5 px-4 text-center font-medium text-slate-400 text-xs">
                              <span className="w-6 h-6 rounded-full bg-slate-100 inline-flex items-center justify-center font-bold text-slate-600">
                                {index + 1}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center uppercase shrink-0">
                                  {catName.charAt(0)}
                                </div>
                                <span className="font-semibold text-slate-800 group-hover:text-emerald-900 transition-colors">
                                  {catName}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                <span>
                                  {item.updatedAt
                                    ? new Date(item.updatedAt).toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    })
                                    : "N/A"}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <button
                                onClick={() => openDeleteModal("category", item._id, catName)}
                                title="Delete category"
                                className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-10 text-center text-slate-400">
                          <div className="flex flex-col items-center justify-center gap-2">
                            <Tag className="w-8 h-8 text-slate-300" />
                            <p className="text-sm font-medium text-slate-500">
                              {categorySearch
                                ? `No categories matching "${categorySearch}"`
                                : "No categories created yet"}
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= WEIGHT UNITS CARD ================= */}
        {(activeTab === "all" || activeTab === "units") && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 flex flex-col justify-between transition-all hover:shadow-md">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-teal-50 text-teal-700 rounded-xl border border-teal-100">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">Weight & Measurement Units</h2>
                    <p className="text-xs text-slate-500">Manage unit standards (e.g. Kg, Ltr, Pcs, Gm)</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-teal-50 text-teal-700 font-semibold text-xs rounded-full border border-teal-200/60">
                  {weightUnits?.length || 0} Listed
                </span>
              </div>

              {/* Add Input Form */}
              <div className="mt-5 space-y-3">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">
                  Add New Weight Unit
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="e.g. Kg, Gram, Liter, Pack, Piece..."
                      className="w-full h-11 pl-4 pr-4 border border-slate-200 rounded-xl outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-sm text-slate-800 placeholder:text-slate-400 bg-slate-50/50 transition-all"
                      value={weightunitnew}
                      onChange={(e) => setWeightUnitnew(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addingWeightunit()}
                      disabled={weightLoading}
                    />
                  </div>
                  <button
                    className="h-11 px-6 bg-teal-700 hover:bg-teal-800 active:scale-95 text-white font-semibold text-sm rounded-xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    onClick={addingWeightunit}
                    disabled={weightLoading}
                  >
                    {weightLoading ? (
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    <span>{weightLoading ? "Adding..." : "Add Now"}</span>
                  </button>
                </div>
              </div>

              {/* Table Top Toolbar (Search) */}
              <div className="mt-6 mb-4 flex items-center justify-between gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search unit name..."
                    className="w-full h-9 pl-9 pr-8 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:border-teal-500 focus:bg-white transition-all text-slate-700 placeholder:text-slate-400"
                    value={weightSearch}
                    onChange={(e) => setWeightSearch(e.target.value)}
                  />
                  {weightSearch && (
                    <button
                      onClick={() => setWeightSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Weight Units Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 text-slate-600 font-semibold text-xs border-b border-slate-200">
                      <th className="py-3 px-4 w-16 text-center">Sl.</th>
                      <th className="py-3 px-4">Unit Name</th>
                      <th className="py-3 px-4 w-32">Added Date</th>
                      <th className="py-3 px-4 w-24 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredWeightUnits.length > 0 ? (
                      filteredWeightUnits.map((item: any, index: number) => {
                        const unitName = item.weightunit || item.weightunitname || "Unnamed";
                        return (
                          <tr
                            key={item._id || index}
                            className="hover:bg-teal-50/40 transition-colors group"
                          >
                            <td className="py-3.5 px-4 text-center font-medium text-slate-400 text-xs">
                              <span className="w-6 h-6 rounded-full bg-slate-100 inline-flex items-center justify-center font-bold text-slate-600">
                                {index + 1}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center uppercase shrink-0">
                                  {unitName.charAt(0)}
                                </div>
                                <span className="font-semibold text-slate-800 group-hover:text-teal-900 transition-colors">
                                  {unitName}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                <span>
                                  {item.updatedAt
                                    ? new Date(item.updatedAt).toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    })
                                    : "N/A"}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <button
                                onClick={() => openDeleteModal("unit", item._id, unitName)}
                                title="Delete unit"
                                className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-10 text-center text-slate-400">
                          <div className="flex flex-col items-center justify-center gap-2">
                            <Scale className="w-8 h-8 text-slate-300" />
                            <p className="text-sm font-medium text-slate-500">
                              {weightSearch
                                ? `No units matching "${weightSearch}"`
                                : "No weight units created yet"}
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ================= DELETE CONFIRMATION MODAL ================= */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="p-3 bg-red-100 rounded-2xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Confirm Deletion</h3>
                <p className="text-xs text-slate-500">This action cannot be undone</p>
              </div>
            </div>

            <p className="text-sm text-slate-600">
              Are you sure you want to delete the {deleteModal.type === "category" ? "category" : "unit"}{" "}
              <strong className="text-slate-900 font-semibold">"{deleteModal.name}"</strong>?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-5 py-2 text-sm font-semibold bg-red-600 hover:bg-red-700 active:scale-95 text-white rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                {isDeleting ? (
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
                <span>{isDeleting ? "Deleting..." : "Delete"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

