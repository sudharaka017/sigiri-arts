"use client";
import { useState, useEffect, useRef } from "react";

export interface CategoryItem {
  id?: number;
  name: string;
  emoji: string;
  imageUrl?: string | null;
}

const DEFAULT_CATEGORIES: CategoryItem[] = [
  { id: 1, name: "Custom Mugs", emoji: "☕", imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80" },
  { id: 2, name: "Digital Printing", emoji: "🖨️", imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80" },
  { id: 3, name: "Custom Tiles", emoji: "🏠", imageUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&auto=format&fit=crop&q=80" },
  { id: 4, name: "Photo Frames", emoji: "🖼️", imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&auto=format&fit=crop&q=80" },
  { id: 5, name: "3D Printing", emoji: "⚙️", imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80" },
  { id: 6, name: "Statues", emoji: "🗿", imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80" },
  { id: 7, name: "Souvenirs", emoji: "🎁", imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80" },
  { id: 8, name: "Special Gifts", emoji: "✨", imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80" },
];

const EMOJIS = ["☕", "🖨️", "🏠", "🖼️", "⚙️", "🗿", "🎁", "✨", "🛍️", "🎨", "📦", "🏆"];

const CATEGORY_EMOJIS = [
  "☕", "🖨️", "🏠", "🖼️", "⚙️", "🗿", "🎁", "✨",
  "👕", "🏷️", "🪵", "🎖️", "🪧", "🎨", "📦", "🏆",
  "📱", "💍", "🧢", "🛍️", "🔖", "🧸", "🕯️", "🏅"
];

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number | null;
  imageEmoji: string;
  imageUrl?: string | null;
  galleryImages?: string[];
  inStock: boolean;
  featured: boolean;
}

const emptyForm = {
  name: "",
  category: DEFAULT_CATEGORIES[0].name,
  description: "",
  price: "",
  imageEmoji: "☕",
  imageUrl: "",
  galleryImages: [] as string[],
  inStock: true,
  featured: false,
};

const ADMIN_PW = "sigiri2024";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>(DEFAULT_CATEGORIES);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Custom Mugs");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [categoryForm, setCategoryForm] = useState({ name: "", emoji: "🛍️", imageUrl: "" });
  const categoryFileInputRef = useRef<HTMLInputElement>(null);
  const [categoryDeleteConfirm, setCategoryDeleteConfirm] = useState<number | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [singleUrlInput, setSingleUrlInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const directCardFileInputRef = useRef<HTMLInputElement>(null);
  const [targetCardProductId, setTargetCardProductId] = useState<number | null>(null);

  // Gallery Images Tab state
  const [selectedGalleryCat, setSelectedGalleryCat] = useState<string>("All");
  const [gallerySearch, setGallerySearch] = useState<string>("");
  const [showAddGalleryModal, setShowAddGalleryModal] = useState(false);
  const [galleryModalProductId, setGalleryModalProductId] = useState<number | null>(null);
  const [galleryModalUrlInput, setGalleryModalUrlInput] = useState<string>("");
  const galleryModalFileInputRef = useRef<HTMLInputElement>(null);
  const galleryCardFileInputRef = useRef<HTMLInputElement>(null);
  const [galleryTargetProductId, setGalleryTargetProductId] = useState<number | null>(null);

  const showMsg = (type: "ok" | "err", text: string) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 3500);
  };

  const fetchProducts = async () => {
    setLoading(true);
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  };

  const [activeAdminTab, setActiveAdminTab] = useState<"products" | "home-images" | "gallery-images">("products");
  const [homeImages, setHomeImages] = useState<Array<{ id: number; title: string; subtitle?: string; imageUrl: string; createdAt: string }>>([]);
  const [homeImageForm, setHomeImageForm] = useState({ title: "", subtitle: "", imageUrl: "" });
  const [showAddHomeImageModal, setShowAddHomeImageModal] = useState(false);
  const homeImageFileInputRef = useRef<HTMLInputElement>(null);

  const fetchHomeImages = async () => {
    try {
      const res = await fetch("/api/home-images");
      if (res.ok) {
        const data = await res.json();
        setHomeImages(data);
      }
    } catch {
      // ignore
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    // Check if session was preserved in sessionStorage
    const savedPw = typeof window !== "undefined" ? sessionStorage.getItem("sigiri_admin_pw") : null;
    if (savedPw === ADMIN_PW) {
      setPassword(savedPw);
      setAuthed(true);
    }
  }, []);

  useEffect(() => {
    if (authed) {
      fetchProducts();
      fetchHomeImages();
      fetchCategories();
    }
  }, [authed]);

  const handleLogin = () => {
    if (password === ADMIN_PW) {
      setAuthed(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("sigiri_admin_pw", password);
      }
      setAuthError("");
    } else {
      setAuthError("Wrong password! Default is sigiri2024");
    }
  };

  const handleFileUpload = async (file: File): Promise<string | null> => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("adminPassword", password);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setUploading(false);
      if (res.ok && data.url) {
        return data.url;
      } else {
        showMsg("err", data.error || "Upload failed");
        return null;
      }
    } catch {
      setUploading(false);
      showMsg("err", "Upload error");
      return null;
    }
  };

  const handleMultipleFilesUpload = async (files: FileList | File[]): Promise<string[]> => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return [];
    setUploading(true);
    const formData = new FormData();
    fileArray.forEach((f) => formData.append("files", f));
    formData.append("adminPassword", password);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setUploading(false);
      if (res.ok && Array.isArray(data.urls) && data.urls.length > 0) {
        return data.urls;
      } else if (res.ok && data.url) {
        return [data.url];
      } else {
        showMsg("err", data.error || "Upload failed");
        return [];
      }
    } catch {
      setUploading(false);
      showMsg("err", "Upload error");
      return [];
    }
  };

  const handleDirectCardImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !targetCardProductId) return;

    const uploadedUrls = await handleMultipleFilesUpload(files);
    if (uploadedUrls.length === 0) return;

    const targetProduct = products.find((p) => p.id === targetCardProductId);
    if (!targetProduct) return;

    const existingGallery = Array.isArray(targetProduct.galleryImages)
      ? targetProduct.galleryImages
      : targetProduct.imageUrl
      ? [targetProduct.imageUrl]
      : [];

    const newUrlsToAdd = uploadedUrls.filter((u) => !existingGallery.includes(u));
    const updatedGallery = [...newUrlsToAdd, ...existingGallery];
    const newCoverUrl = targetProduct.imageUrl || uploadedUrls[0];

    const res = await fetch(`/api/products/${targetCardProductId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...targetProduct,
        imageUrl: newCoverUrl,
        galleryImages: updatedGallery,
        adminPassword: password,
      }),
    });

    if (res.ok) {
      showMsg("ok", `${uploadedUrls.length} photo(s) added to gallery successfully!`);
      fetchProducts();
    } else {
      showMsg("err", "Failed to update product photos");
    }
    setTargetCardProductId(null);
    if (directCardFileInputRef.current) directCardFileInputRef.current.value = "";
  };

  const handleDeletePhotoFromProduct = async (productId: number, photoUrl: string) => {
    const targetProduct = products.find((p) => p.id === productId);
    if (!targetProduct) return;

    const existingGallery = Array.isArray(targetProduct.galleryImages)
      ? targetProduct.galleryImages
      : targetProduct.imageUrl
      ? [targetProduct.imageUrl]
      : [];

    const updatedGallery = existingGallery.filter((url) => url !== photoUrl);
    const newCover = targetProduct.imageUrl === photoUrl
      ? (updatedGallery[0] || null)
      : targetProduct.imageUrl;

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...targetProduct,
          imageUrl: newCover,
          galleryImages: updatedGallery,
          adminPassword: password,
        }),
      });
      if (res.ok) {
        showMsg("ok", "Photo removed from gallery!");
        fetchProducts();
      } else {
        showMsg("err", "Failed to remove photo");
      }
    } catch {
      showMsg("err", "Error removing photo");
    }
  };

  const handleSetCoverPhoto = async (productId: number, photoUrl: string) => {
    const targetProduct = products.find((p) => p.id === productId);
    if (!targetProduct) return;

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...targetProduct,
          imageUrl: photoUrl,
          adminPassword: password,
        }),
      });
      if (res.ok) {
        showMsg("ok", "Set as primary cover photo!");
        fetchProducts();
      } else {
        showMsg("err", "Failed to set cover photo");
      }
    } catch {
      showMsg("err", "Error updating cover");
    }
  };

  const handleGalleryCardUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !galleryTargetProductId) return;

    const uploadedUrls = await handleMultipleFilesUpload(files);
    if (uploadedUrls.length === 0) return;

    const targetProduct = products.find((p) => p.id === galleryTargetProductId);
    if (!targetProduct) return;

    const existingGallery = Array.isArray(targetProduct.galleryImages)
      ? targetProduct.galleryImages
      : targetProduct.imageUrl
      ? [targetProduct.imageUrl]
      : [];

    const newUrlsToAdd = uploadedUrls.filter((u) => !existingGallery.includes(u));
    const updatedGallery = [...newUrlsToAdd, ...existingGallery];
    const newCoverUrl = targetProduct.imageUrl || uploadedUrls[0];

    const res = await fetch(`/api/products/${galleryTargetProductId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...targetProduct,
        imageUrl: newCoverUrl,
        galleryImages: updatedGallery,
        adminPassword: password,
      }),
    });

    if (res.ok) {
      showMsg("ok", `${uploadedUrls.length} photo(s) added to gallery!`);
      fetchProducts();
    } else {
      showMsg("err", "Failed to upload photos");
    }
    setGalleryTargetProductId(null);
    if (galleryCardFileInputRef.current) galleryCardFileInputRef.current.value = "";
  };

  const handleAddPhotosToSelectedProduct = async (productId: number, newUrls: string[]) => {
    const targetProduct = products.find((p) => p.id === productId);
    if (!targetProduct) return;

    const existingGallery = Array.isArray(targetProduct.galleryImages)
      ? targetProduct.galleryImages
      : targetProduct.imageUrl
      ? [targetProduct.imageUrl]
      : [];

    const toAdd = newUrls.filter((u) => u && !existingGallery.includes(u));
    if (toAdd.length === 0) return;

    const updatedGallery = [...toAdd, ...existingGallery];
    const newCover = targetProduct.imageUrl || toAdd[0];

    const res = await fetch(`/api/products/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...targetProduct,
        imageUrl: newCover,
        galleryImages: updatedGallery,
        adminPassword: password,
      }),
    });

    if (res.ok) {
      showMsg("ok", `${toAdd.length} photo(s) saved to gallery!`);
      fetchProducts();
    } else {
      showMsg("err", "Failed to add photos to gallery");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const coverUrl = form.imageUrl || (form.galleryImages.length > 0 ? form.galleryImages[0] : "");
    const gallery = form.galleryImages.length > 0
      ? form.galleryImages
      : coverUrl
      ? [coverUrl]
      : [];

    const payload = {
      ...form,
      imageUrl: coverUrl,
      galleryImages: gallery,
      adminPassword: password,
    };
    const url = editingProduct ? `/api/products/${editingProduct.id}` : "/api/products";
    const method = editingProduct ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      showMsg("ok", editingProduct ? "Product updated!" : "New product added!");
      setForm(emptyForm);
      setSingleUrlInput("");
      setEditingProduct(null);
      setShowAddForm(false);
      fetchProducts();
    } else {
      showMsg("err", "Failed to save product.");
    }
    setSaving(false);
  };

  const startEdit = (p: Product) => {
    setEditingProduct(p);
    const gallery = Array.isArray(p.galleryImages) && p.galleryImages.length > 0
      ? p.galleryImages
      : p.imageUrl
      ? [p.imageUrl]
      : [];

    setForm({
      name: p.name,
      category: p.category,
      description: p.description,
      price: p.price?.toString() || "",
      imageEmoji: p.imageEmoji,
      imageUrl: p.imageUrl || (gallery[0] || ""),
      galleryImages: gallery,
      inStock: p.inStock,
      featured: p.featured,
    });
    setSingleUrlInput("");
    setShowAddForm(true);
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminPassword: password }),
    });
    if (res.ok) {
      showMsg("ok", "Product deleted!");
      fetchProducts();
    } else {
      showMsg("err", "Failed to delete.");
    }
    setDeleteConfirm(null);
  };

  const handleAddHomeImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!homeImageForm.title || !homeImageForm.imageUrl) {
      showMsg("err", "Title and image are required");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/home-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...homeImageForm,
          adminPassword: password,
        }),
      });
      if (res.ok) {
        showMsg("ok", "Home Image added successfully!");
        setHomeImageForm({ title: "", subtitle: "", imageUrl: "" });
        setShowAddHomeImageModal(false);
        fetchHomeImages();
      } else {
        showMsg("err", "Failed to add Home Image.");
      }
    } catch {
      showMsg("err", "Error saving image.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteHomeImage = async (id: number) => {
    try {
      const res = await fetch(`/api/home-images/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminPassword: password }),
      });
      if (res.ok) {
        showMsg("ok", "Home image deleted!");
        fetchHomeImages();
      } else {
        showMsg("err", "Failed to delete.");
      }
    } catch {
      showMsg("err", "Error deleting image.");
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name.trim()) {
      showMsg("err", "Category name is required");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...categoryForm,
          imageUrl: categoryForm.imageUrl.trim() || null,
          adminPassword: password,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        showMsg("ok", `Category "${categoryForm.name.trim()}" added successfully!`);
        setCategoryForm({ name: "", emoji: "🛍️", imageUrl: "" });
        setShowAddCategoryModal(false);
        await fetchCategories();
        setSelectedCategory(data.name || categoryForm.name.trim());
      } else {
        showMsg("err", data.error || "Failed to add category");
      }
    } catch {
      showMsg("err", "Error adding category.");
    } finally {
      setSaving(false);
    }
  };

  const getCategoryPhoto = (cat: CategoryItem) => {
    if (cat.imageUrl) return cat.imageUrl;
    const prod = products.find((p) => p.category === cat.name && p.imageUrl);
    return prod?.imageUrl || null;
  };

  const handleDeleteCategory = async (catId: number, catName: string) => {
    const prodCount = catProducts(catName).length;
    if (prodCount > 0) {
      if (!confirm(`Warning: "${catName}" has ${prodCount} products. Are you sure you want to delete this category?`)) {
        return;
      }
    }
    try {
      const res = await fetch(`/api/categories/${catId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminPassword: password }),
      });
      if (res.ok) {
        showMsg("ok", `Category "${catName}" deleted!`);
        await fetchCategories();
        if (selectedCategory === catName) {
          const remaining = categories.filter((c) => c.id !== catId);
          setSelectedCategory(remaining[0]?.name || "");
        }
      } else {
        showMsg("err", "Failed to delete category.");
      }
    } catch {
      showMsg("err", "Error deleting category.");
    }
    setCategoryDeleteConfirm(null);
  };

  const catProducts = (cat: string) => products.filter((p) => p.category === cat);
  const currentCatProducts = catProducts(selectedCategory);

  const Toggle = ({
    value,
    onChange,
    label,
    color = "bg-[#CC0000]",
  }: {
    value: boolean;
    onChange: () => void;
    label: string;
    color?: string;
  }) => (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <div
        onClick={onChange}
        className={`w-12 h-6 rounded-full transition-colors duration-300 flex items-center px-1 cursor-pointer ${
          value ? color : "bg-[var(--b-2)]"
        }`}
      >
        <div
          className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
            value ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </div>
      <span className="text-[var(--c-1)] text-sm font-semibold">{label}</span>
    </label>
  );

  // ─── LOGIN SCREEN ───
  if (!authed) {
    return (
      <div className="min-h-screen bg-[var(--bg-1)] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-[var(--bg-card)] border-2 border-[var(--b-1)] rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <p className="text-6xl mb-3">🔐</p>
            <h1 className="text-2xl font-black text-[var(--c-1)]">Sigiri Arts Admin</h1>
            <p className="text-[#CC0000] text-xs font-bold tracking-widest uppercase mt-1">Management Portal</p>
          </div>
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Enter admin password..."
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setAuthError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-5 py-3.5 rounded-xl text-sm"
            />
            {authError && <p className="text-red-500 text-sm font-semibold">{authError}</p>}
            <button
              onClick={handleLogin}
              className="w-full bg-[#CC0000] hover:bg-[#FF1111] text-white py-3.5 font-black text-sm tracking-widest uppercase rounded-xl transition-all shadow-lg shadow-red-600/30"
            >
              Sign In →
            </button>
          </div>
          <p className="text-center text-[var(--c-4)] text-xs mt-6">
            Default password: <span className="text-[#CC0000] font-bold">sigiri2024</span>
          </p>
        </div>
      </div>
    );
  }

  // ─── MAIN ADMIN DASHBOARD ───
  return (
    <div className="min-h-screen bg-[var(--bg-1)] transition-colors duration-300">
      <input
        type="file"
        ref={directCardFileInputRef}
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleDirectCardImageChange}
      />

      {/* Top Header Bar */}
      <div className="bg-[var(--bg-card)] border-b border-[var(--b-1)] sticky top-0 z-40 backdrop-blur-md">
        <div className="page-container py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[var(--c-1)] font-black text-xl flex items-center gap-2">
              <span>⚙️</span>
              <span>Sigiri Arts Admin</span>
            </p>
            <p className="text-[#CC0000] text-xs font-bold tracking-widest uppercase">Category & Image Manager</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setShowAddForm(true);
                setEditingProduct(null);
                setForm({
                  ...emptyForm,
                  category: selectedCategory,
                });
              }}
              className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-5 py-2.5 text-sm font-black rounded-xl transition-all shadow-md shadow-red-600/20 flex items-center gap-2"
            >
              <span>➕</span>
              <span>Add New Item</span>
            </button>
            <a
              href="/"
              className="bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-2)] hover:text-[#CC0000] px-4 py-2.5 rounded-xl text-sm font-bold transition-all hidden sm:block"
            >
              View Site
            </a>
            <button
              onClick={() => {
                setAuthed(false);
                setPassword("");
                if (typeof window !== "undefined") {
                  sessionStorage.removeItem("sigiri_admin_pw");
                }
              }}
              className="border border-[#CC0000]/40 text-[#CC0000] hover:bg-[#CC0000]/10 px-3.5 py-2 rounded-xl text-xs font-bold transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {msg && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-2xl text-sm font-bold shadow-2xl transition-all ${
            msg.type === "ok" ? "bg-green-600 text-white" : "bg-red-600 text-white"
          }`}
        >
          {msg.type === "ok" ? "✓ " : "✕ "} {msg.text}
        </div>
      )}

      {/* Modal Form for Add/Edit */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] rounded-3xl p-6 sm:p-8 w-full max-w-2xl shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--b-1)]">
              <div>
                <h3 className="text-[var(--c-1)] text-2xl font-black">
                  {editingProduct ? "✏️ Edit Product & Photo" : "➕ Add Product"}
                </h3>
                <p className="text-[var(--c-3)] text-xs font-medium mt-0.5">
                  Category: <strong className="text-[#CC0000]">{form.category}</strong>
                </p>
              </div>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setEditingProduct(null);
                  setForm(emptyForm);
                }}
                className="text-[var(--c-4)] hover:text-[#CC0000] text-3xl leading-none font-bold p-1"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Photo Upload Zone (Multiple Photos Allowed) */}
              <div className="bg-[var(--bg-1)] border-2 border-dashed border-[var(--b-1)] rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <label className="text-[var(--c-1)] text-sm font-black block">
                      📸 Product Photos &amp; Gallery
                    </label>
                    <p className="text-[var(--c-3)] text-xs mt-0.5">
                      Upload multiple photos for this product. Click ⭐ to set Cover Photo.
                    </p>
                  </div>
                  <span className="text-xs bg-[#CC0000]/15 text-[#CC0000] font-black px-2.5 py-1 rounded-full border border-[#CC0000]/30">
                    {form.galleryImages.length} {form.galleryImages.length === 1 ? "Photo" : "Photos"}
                  </span>
                </div>

                {/* Grid of uploaded photos */}
                {form.galleryImages.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    {form.galleryImages.map((imgUrl, idx) => {
                      const isCover = form.imageUrl === imgUrl || (!form.imageUrl && idx === 0);
                      return (
                        <div
                          key={idx}
                          className={`relative aspect-square rounded-xl overflow-hidden border-2 bg-black/40 group ${
                            isCover ? "border-[#CC0000] shadow-md shadow-red-600/30" : "border-[var(--b-1)]"
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`Product photo ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />

                          {/* Cover badge */}
                          {isCover && (
                            <span className="absolute top-1.5 left-1.5 bg-[#CC0000] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                              ⭐ Cover
                            </span>
                          )}

                          {/* Action Overlay */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-2">
                            {!isCover && (
                              <button
                                type="button"
                                onClick={() => setForm({ ...form, imageUrl: imgUrl })}
                                className="bg-yellow-500 hover:bg-yellow-400 text-black text-[10px] font-black px-2 py-1 rounded shadow cursor-pointer"
                              >
                                Set Cover
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                const updated = form.galleryImages.filter((_, i) => i !== idx);
                                const newCover = isCover ? (updated[0] || "") : form.imageUrl;
                                setForm({ ...form, galleryImages: updated, imageUrl: newCover });
                              }}
                              className="bg-red-600 hover:bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded shadow cursor-pointer"
                            >
                              ✕ Remove
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Upload Action Card */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-6 border-2 border-dashed border-[var(--b-2)] hover:border-[#CC0000] rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors bg-[var(--bg-card)] mb-4 text-center group"
                >
                  <span className="text-3xl mb-1.5 group-hover:scale-110 transition-transform">📷</span>
                  <p className="text-[var(--c-1)] font-bold text-sm">
                    {uploading ? "Uploading images..." : "Click to Upload Photos (Select One or Multiple)"}
                  </p>
                  <p className="text-[var(--c-4)] text-xs mt-1">
                    Select multiple files at once · JPG, PNG, WEBP supported
                  </p>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={async (e) => {
                    const files = e.target.files;
                    if (files && files.length > 0) {
                      const urls = await handleMultipleFilesUpload(files);
                      if (urls.length > 0) {
                        setForm((f) => {
                          const merged = [...f.galleryImages, ...urls];
                          return {
                            ...f,
                            galleryImages: merged,
                            imageUrl: f.imageUrl || urls[0],
                          };
                        });
                      }
                    }
                  }}
                />

                {/* Paste URL row */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Or enter Image URL (https://...)"
                    value={singleUrlInput}
                    onChange={(e) => setSingleUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (singleUrlInput.trim()) {
                          setForm((f) => ({
                            ...f,
                            galleryImages: [...f.galleryImages, singleUrlInput.trim()],
                            imageUrl: f.imageUrl || singleUrlInput.trim(),
                          }));
                          setSingleUrlInput("");
                        }
                      }
                    }}
                    className="flex-1 bg-[var(--bg-card)] border border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-4 py-2.5 rounded-xl text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (singleUrlInput.trim()) {
                        setForm((f) => ({
                          ...f,
                          galleryImages: [...f.galleryImages, singleUrlInput.trim()],
                          imageUrl: f.imageUrl || singleUrlInput.trim(),
                        }));
                        setSingleUrlInput("");
                      }
                    }}
                    className="bg-[var(--bg-card)] border border-[var(--b-1)] hover:border-[#CC0000] text-[var(--c-1)] px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    + Add URL
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    📁 Browse Files
                  </button>
                </div>
              </div>

              {/* Product Name */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Product Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Magic Color Changing Mug"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-4 py-3 rounded-xl text-sm"
                />
              </div>

              {/* Category */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Category *
                </label>
                <select
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] px-4 py-3 rounded-xl text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.emoji} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe this item..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-4 py-3 rounded-xl text-sm resize-none"
                />
              </div>

              {/* Price */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Price in LKR (Rs.)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="e.g. 1200"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-4 py-3 rounded-xl text-sm"
                />
              </div>

              {/* Icon / Emoji Selection */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Badge Icon
                </label>
                <div className="flex gap-2 flex-wrap bg-[var(--bg-1)] border border-[var(--b-1)] rounded-xl p-2.5">
                  {EMOJIS.map((e) => (
                    <button
                      type="button"
                      key={e}
                      onClick={() => setForm({ ...form, imageEmoji: e })}
                      className={`text-2xl p-2 rounded-xl transition-all ${
                        form.imageEmoji === e ? "bg-[#CC0000] text-white scale-110 shadow-md" : "hover:bg-[var(--bg-3)]"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-8 pt-2">
                <Toggle
                  value={form.inStock}
                  onChange={() => setForm({ ...form, inStock: !form.inStock })}
                  label="In Stock"
                />
                <Toggle
                  value={form.featured}
                  onChange={() => setForm({ ...form, featured: !form.featured })}
                  label="Featured ⭐"
                  color="bg-yellow-500"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 pt-4 border-t border-[var(--b-1)]">
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="flex-1 bg-[#CC0000] hover:bg-[#FF1111] disabled:opacity-50 text-white py-3.5 font-black text-sm tracking-widest uppercase rounded-xl transition-all shadow-lg shadow-red-600/30"
                >
                  {saving ? "Saving..." : editingProduct ? "💾 Save Changes" : "➕ Add Product"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingProduct(null);
                    setForm(emptyForm);
                  }}
                  className="px-6 py-3.5 bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-2)] rounded-xl text-sm font-bold hover:border-[var(--b-2)] transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Add Home Image */}
      {showAddHomeImageModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] rounded-3xl p-6 sm:p-8 w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--b-1)]">
              <div>
                <h3 className="text-[var(--c-1)] text-2xl font-black">
                  ➕ Add Home Image
                </h3>
                <p className="text-[var(--c-3)] text-xs mt-1">
                  Upload custom design or trophy photo for Home Page Showcase Carousel
                </p>
              </div>
              <button
                onClick={() => setShowAddHomeImageModal(false)}
                className="w-9 h-9 rounded-full bg-[var(--bg-1)] text-[var(--c-3)] hover:text-[var(--c-1)] flex items-center justify-center font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddHomeImage} className="space-y-4">
              {/* Photo Upload */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-2">
                  Image / Photo *
                </label>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 rounded-2xl bg-[var(--bg-1)] border-2 border-[var(--b-1)] overflow-hidden flex items-center justify-center shrink-0">
                    {homeImageForm.imageUrl ? (
                      <img src={homeImageForm.imageUrl} alt="preview" className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="text-3xl">🏆</span>
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <input
                      type="file"
                      ref={homeImageFileInputRef}
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await handleFileUpload(file);
                        if (url) setHomeImageForm((prev) => ({ ...prev, imageUrl: url }));
                      }}
                    />
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => homeImageFileInputRef.current?.click()}
                      className="w-full bg-[var(--bg-1)] hover:bg-[#CC0000] text-[var(--c-1)] hover:text-white border border-[var(--b-1)] hover:border-[#CC0000] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <span>📸</span>
                      <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
                    </button>
                    <input
                      type="url"
                      placeholder="Or enter Image URL..."
                      value={homeImageForm.imageUrl}
                      onChange={(e) => setHomeImageForm({ ...homeImageForm, imageUrl: e.target.value })}
                      className="w-full bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-1)] text-xs px-3 py-2 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Item Title *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Lenovo Best Overall Performance"
                  value={homeImageForm.title}
                  onChange={(e) => setHomeImageForm({ ...homeImageForm, title: e.target.value })}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] px-4 py-2.5 rounded-xl text-sm"
                />
              </div>

              {/* Subtitle */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Subtitle / Award Details (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Award Trophy 2025"
                  value={homeImageForm.subtitle}
                  onChange={(e) => setHomeImageForm({ ...homeImageForm, subtitle: e.target.value })}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] px-4 py-2.5 rounded-xl text-sm"
                />
              </div>

              <div className="flex gap-3 pt-3 border-t border-[var(--b-1)]">
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="flex-1 bg-[#CC0000] hover:bg-[#FF1111] disabled:opacity-50 text-white py-3 font-bold text-sm tracking-wider uppercase rounded-xl transition-all shadow-md"
                >
                  {saving ? "Saving..." : "➕ Add Home Image"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddHomeImageModal(false)}
                  className="px-5 py-3 bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-2)] rounded-xl text-sm font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Add Category */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] rounded-3xl p-6 sm:p-8 w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--b-1)]">
              <div>
                <h3 className="text-[var(--c-1)] text-2xl font-black flex items-center gap-2">
                  <span>➕</span>
                  <span>Add New Category</span>
                </h3>
                <p className="text-[var(--c-3)] text-xs mt-1">
                  Create a custom product category for your catalog &amp; services
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddCategoryModal(false)}
                className="w-9 h-9 rounded-full bg-[var(--bg-1)] text-[var(--c-3)] hover:text-[var(--c-1)] flex items-center justify-center font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCategory} className="space-y-5">
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Category Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. T-Shirts & Caps, Wood Carvings..."
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-4 py-3 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Choose Icon / Emoji
                </label>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#CC0000]/15 border border-[#CC0000]/30 flex items-center justify-center text-3xl shrink-0">
                    {categoryForm.emoji}
                  </div>
                  <input
                    type="text"
                    maxLength={4}
                    placeholder="Emoji"
                    value={categoryForm.emoji}
                    onChange={(e) => setCategoryForm({ ...categoryForm, emoji: e.target.value })}
                    className="w-24 bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] px-3 py-2.5 rounded-xl text-center text-xl"
                  />
                  <span className="text-xs text-[var(--c-3)]">Or click an icon below:</span>
                </div>

                <div className="flex gap-2 flex-wrap bg-[var(--bg-1)] border border-[var(--b-1)] rounded-xl p-3 max-h-36 overflow-y-auto">
                  {CATEGORY_EMOJIS.map((e) => (
                    <button
                      type="button"
                      key={e}
                      onClick={() => setCategoryForm({ ...categoryForm, emoji: e })}
                      className={`text-2xl p-2 rounded-xl transition-all cursor-pointer ${
                        categoryForm.emoji === e
                          ? "bg-[#CC0000] text-white scale-110 shadow-md"
                          : "hover:bg-[var(--bg-3)]"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Photo / Image */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Category Photo (Thumbnail)
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  {/* Photo Preview */}
                  <div className="w-16 h-16 rounded-2xl bg-[var(--bg-1)] border-2 border-[var(--b-1)] overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
                    {categoryForm.imageUrl ? (
                      <img
                        src={categoryForm.imageUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl">{categoryForm.emoji}</span>
                    )}
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    <input
                      type="url"
                      placeholder="Paste image URL (https://...)"
                      value={categoryForm.imageUrl}
                      onChange={(e) => setCategoryForm({ ...categoryForm, imageUrl: e.target.value })}
                      className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-4 py-2.5 rounded-xl text-xs"
                    />

                    <div className="flex items-center gap-2">
                      <input
                        ref={categoryFileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const uploaded = await handleFileUpload(file);
                          if (uploaded) {
                            setCategoryForm((prev) => ({ ...prev, imageUrl: uploaded }));
                            showMsg("ok", "Category photo uploaded!");
                          }
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => categoryFileInputRef.current?.click()}
                        disabled={uploading}
                        className="px-3 py-1.5 bg-[var(--bg-1)] hover:bg-[#CC0000]/10 border border-[var(--b-1)] hover:border-[#CC0000] text-[var(--c-2)] hover:text-[#CC0000] rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        📁 {uploading ? "Uploading..." : "Upload Photo"}
                      </button>
                      {categoryForm.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setCategoryForm({ ...categoryForm, imageUrl: "" })}
                          className="text-red-500 hover:text-red-400 text-xs font-semibold cursor-pointer"
                        >
                          Remove Photo
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-[var(--b-1)]">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-[#CC0000] hover:bg-[#FF1111] disabled:opacity-50 text-white py-3.5 font-bold text-sm tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer"
                >
                  {saving ? "Creating..." : "➕ Create Category"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddCategoryModal(false)}
                  className="px-5 py-3.5 bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-2)] rounded-xl text-sm font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Add Gallery Images */}
      {showAddGalleryModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] rounded-3xl p-6 sm:p-8 w-full max-w-lg shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--b-1)]">
              <div>
                <h3 className="text-[var(--c-1)] text-2xl font-black flex items-center gap-2">
                  <span>🖼️</span>
                  <span>Add Gallery Images</span>
                </h3>
                <p className="text-[var(--c-3)] text-xs mt-1">
                  Upload multiple photos to any product in the gallery showcase
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddGalleryModal(false)}
                className="w-9 h-9 rounded-full bg-[var(--bg-1)] text-[var(--c-3)] hover:text-[var(--c-1)] flex items-center justify-center font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5">
              {/* Select Product */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Select Product *
                </label>
                <select
                  value={galleryModalProductId || (products[0]?.id ?? "")}
                  onChange={(e) => setGalleryModalProductId(Number(e.target.value))}
                  className="w-full bg-[var(--bg-1)] border-2 border-[var(--b-1)] text-[var(--c-1)] px-4 py-3 rounded-xl text-sm"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.imageEmoji} {p.name} ({p.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Upload Multiple Files */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Upload Photos (Select Multiple)
                </label>
                <div
                  onClick={() => galleryModalFileInputRef.current?.click()}
                  className="w-full py-8 border-2 border-dashed border-[var(--b-2)] hover:border-[#CC0000] rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors bg-[var(--bg-1)] text-center group"
                >
                  <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">📁</span>
                  <p className="text-[var(--c-1)] font-bold text-sm">
                    {uploading ? "Uploading photos..." : "Click to Select One or Multiple Photos"}
                  </p>
                  <p className="text-[var(--c-4)] text-xs mt-1">
                    JPG, PNG, WEBP files supported · Select multiple files at once
                  </p>
                </div>

                <input
                  type="file"
                  ref={galleryModalFileInputRef}
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={async (e) => {
                    const files = e.target.files;
                    const prodId = galleryModalProductId || products[0]?.id;
                    if (files && files.length > 0 && prodId) {
                      const uploadedUrls = await handleMultipleFilesUpload(files);
                      if (uploadedUrls.length > 0) {
                        await handleAddPhotosToSelectedProduct(prodId, uploadedUrls);
                        setShowAddGalleryModal(false);
                      }
                    }
                  }}
                />
              </div>

              {/* Or paste image URL */}
              <div>
                <label className="text-[var(--c-3)] text-xs uppercase tracking-wider block font-bold mb-1.5">
                  Or Add by Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://..."
                    value={galleryModalUrlInput}
                    onChange={(e) => setGalleryModalUrlInput(e.target.value)}
                    className="flex-1 bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-4 py-2.5 rounded-xl text-xs"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      const prodId = galleryModalProductId || products[0]?.id;
                      if (galleryModalUrlInput.trim() && prodId) {
                        await handleAddPhotosToSelectedProduct(prodId, [galleryModalUrlInput.trim()]);
                        setGalleryModalUrlInput("");
                        setShowAddGalleryModal(false);
                      }
                    }}
                    className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    + Add URL
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--b-1)] flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddGalleryModal(false)}
                  className="px-5 py-2.5 bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-2)] rounded-xl text-sm font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── MAIN CONTENT ─── */}
      <div className="page-container py-12 lg:py-16">
        {/* Top View Selector Tabs: Products vs Home Images vs Gallery Images */}
        <div className="flex items-center gap-3 mb-12 pb-6 border-b border-[var(--b-1)] overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveAdminTab("products")}
            className={`px-6 py-3 rounded-2xl font-black text-sm tracking-wide transition-all cursor-pointer flex items-center gap-2.5 shrink-0 ${
              activeAdminTab === "products"
                ? "bg-[#CC0000] text-white shadow-lg shadow-red-600/30 scale-105"
                : "bg-[var(--bg-card)] border border-[var(--b-1)] text-[var(--c-3)] hover:text-[var(--c-1)] hover:border-[#444]"
            }`}
          >
            <span>🛍️</span>
            <span>Product Catalog</span>
            <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full">
              {products.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAdminTab("home-images")}
            className={`px-6 py-3 rounded-2xl font-black text-sm tracking-wide transition-all cursor-pointer flex items-center gap-2.5 shrink-0 ${
              activeAdminTab === "home-images"
                ? "bg-[#CC0000] text-white shadow-lg shadow-red-600/30 scale-105"
                : "bg-[var(--bg-card)] border border-[var(--b-1)] text-[var(--c-3)] hover:text-[var(--c-1)] hover:border-[#444]"
            }`}
          >
            <span>🏆</span>
            <span>Home Image</span>
            <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full">
              {homeImages.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAdminTab("gallery-images")}
            className={`px-6 py-3 rounded-2xl font-black text-sm tracking-wide transition-all cursor-pointer flex items-center gap-2.5 shrink-0 ${
              activeAdminTab === "gallery-images"
                ? "bg-[#CC0000] text-white shadow-lg shadow-red-600/30 scale-105"
                : "bg-[var(--bg-card)] border border-[var(--b-1)] text-[var(--c-3)] hover:text-[var(--c-1)] hover:border-[#444]"
            }`}
          >
            <span>🖼️</span>
            <span>Gallery Image</span>
            <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full">
              {products.reduce(
                (acc, p) =>
                  acc +
                  (Array.isArray(p.galleryImages) && p.galleryImages.length > 0
                    ? p.galleryImages.length
                    : p.imageUrl
                    ? 1
                    : 0),
                0
              )}
            </span>
          </button>
        </div>

        {/* ─── HOME IMAGE MANAGEMENT VIEW ─── */}
        {activeAdminTab === "home-images" && (
          <div>
            {/* Header matching main site spacing */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6" style={{ marginBottom: "50px" }}>
              <div>
                <span className="text-[#CC0000] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase mb-2 inline-block">
                  Showcase Carousel
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--c-1)] tracking-tight leading-tight">
                  Home <span className="gradient-text">Images</span>
                </h2>
                <div className="w-24 h-1 bg-[#CC0000] rounded-full my-3" />
                <p className="text-[var(--c-2)] text-sm sm:text-base max-w-xl leading-relaxed mt-2 font-normal">
                  Manage trophy, award, and custom design carousel photos displayed at the end of the Home page.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setHomeImageForm({ title: "", subtitle: "", imageUrl: "" });
                  setShowAddHomeImageModal(true);
                }}
                className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-red-600/30 shrink-0 cursor-pointer"
              >
                <span>➕</span>
                <span>Add Home Image</span>
              </button>
            </div>

            {homeImages.length === 0 ? (
              <div className="text-center py-24 px-6 bg-[var(--bg-card)] border-2 border-dashed border-[var(--b-1)] rounded-3xl max-w-lg mx-auto">
                <span className="text-6xl mb-4 block">🏆</span>
                <p className="text-[var(--c-1)] font-black text-xl mb-2">No Home Images uploaded yet</p>
                <p className="text-[var(--c-3)] text-sm mb-6">
                  Click &apos;Add Home Image&apos; to showcase your custom designs and awards.
                </p>
                <button
                  type="button"
                  onClick={() => setShowAddHomeImageModal(true)}
                  className="bg-[#CC0000] text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Upload First Image
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6" style={{ marginBottom: "60px" }}>
                {homeImages.map((img) => (
                  <div
                    key={img.id}
                    className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] hover:border-[#CC0000] rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 card-glow group shadow-md hover:shadow-2xl"
                  >
                    <div>
                      {/* Photo preview (Strict 4:3 Aspect Ratio) */}
                      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-[var(--bg-1)] border border-[var(--b-1)] flex items-center justify-center">
                        <img
                          src={img.imageUrl}
                          alt={img.title}
                          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <h4 className="text-[var(--c-1)] font-bold text-base line-clamp-1 mb-1 text-center group-hover:text-[#CC0000] transition-colors">
                        {img.title}
                      </h4>
                      {img.subtitle && (
                        <p className="text-[var(--c-3)] text-xs uppercase tracking-wider font-semibold text-center mb-4">
                          {img.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[var(--b-1)] flex items-center justify-between gap-2 mt-auto">
                      <span className="text-[var(--c-4)] text-[11px] font-bold">ID #{img.id}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteHomeImage(img.id)}
                        className="bg-[var(--bg-1)] hover:bg-red-600 hover:text-white border border-[var(--b-1)] hover:border-red-600 text-[var(--c-3)] px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>🗑️</span>
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── GALLERY IMAGES MANAGEMENT VIEW ─── */}
        {activeAdminTab === "gallery-images" && (
          <div>
            {/* Hidden multi-file input for quick inline product card uploads */}
            <input
              type="file"
              ref={galleryCardFileInputRef}
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleGalleryCardUpload}
            />

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6" style={{ marginBottom: "50px" }}>
              <div>
                <span className="text-[#CC0000] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase mb-2 inline-block">
                  Showcase Photos
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--c-1)] tracking-tight leading-tight">
                  Product <span className="gradient-text">Gallery Images</span>
                </h2>
                <div className="w-24 h-1 bg-[#CC0000] rounded-full my-3" />
                <p className="text-[var(--c-2)] text-sm sm:text-base max-w-xl leading-relaxed mt-2 font-normal">
                  Manage real showcase photos displayed in the Product Gallery. Upload multiple photos per product, set cover images, and organize showcases.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setGalleryModalProductId(products[0]?.id || null);
                  setGalleryModalUrlInput("");
                  setShowAddGalleryModal(true);
                }}
                className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-red-600/30 shrink-0 cursor-pointer"
              >
                <span>➕</span>
                <span>Add Gallery Images</span>
              </button>
            </div>

            {/* Filter Bar (Category Pills + Search) */}
            <div className="bg-[var(--bg-card)] border border-[var(--b-1)] rounded-3xl p-4 sm:p-5 mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                <button
                  type="button"
                  onClick={() => setSelectedGalleryCat("All")}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedGalleryCat === "All"
                      ? "bg-[#CC0000] text-white shadow"
                      : "bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-3)] hover:text-[var(--c-1)]"
                  }`}
                >
                  All Categories ({products.length})
                </button>
                {categories.map((c) => {
                  const pCount = products.filter((p) => p.category === c.name).length;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedGalleryCat(c.name)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                        selectedGalleryCat === c.name
                          ? "bg-[#CC0000] text-white"
                          : "bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-3)] hover:text-[var(--c-1)]"
                      }`}
                    >
                      <span>{c.emoji}</span>
                      <span>{c.name}</span>
                      <span className="opacity-60 text-[10px]">({pCount})</span>
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative min-w-[220px]">
                <input
                  type="text"
                  placeholder="Filter products..."
                  value={gallerySearch}
                  onChange={(e) => setGallerySearch(e.target.value)}
                  className="w-full bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-1)] placeholder-[var(--c-4)] px-3.5 py-2 rounded-xl text-xs"
                />
                {gallerySearch && (
                  <button
                    onClick={() => setGallerySearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--c-4)] hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* List of Products and their Gallery Photos */}
            {(() => {
              let displayList = products;
              if (selectedGalleryCat !== "All") {
                displayList = displayList.filter((p) => p.category === selectedGalleryCat);
              }
              if (gallerySearch.trim()) {
                const q = gallerySearch.toLowerCase();
                displayList = displayList.filter(
                  (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
                );
              }

              if (displayList.length === 0) {
                return (
                  <div className="text-center py-20 bg-[var(--bg-card)] border-2 border-[var(--b-1)] rounded-3xl p-8">
                    <span className="text-6xl mb-3 block">📭</span>
                    <p className="text-[var(--c-1)] font-bold text-lg">No products found</p>
                    <p className="text-[var(--c-3)] text-sm mt-1">Try selecting another category or clear search</p>
                  </div>
                );
              }

              return (
                <div className="space-y-6">
                  {displayList.map((product) => {
                    const photos =
                      Array.isArray(product.galleryImages) && product.galleryImages.length > 0
                        ? product.galleryImages
                        : product.imageUrl
                        ? [product.imageUrl]
                        : [];

                    return (
                      <div
                        key={product.id}
                        className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] hover:border-[#333] rounded-3xl p-6 transition-all shadow-md"
                      >
                        {/* Header of product */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--b-1)]">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl p-2 bg-[#CC0000]/10 rounded-2xl border border-[#CC0000]/20">
                              {product.imageEmoji}
                            </span>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-lg font-black text-[var(--c-1)]">{product.name}</h3>
                                <span className="bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-3)] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                                  {product.category}
                                </span>
                                {product.price && (
                                  <span className="text-xs text-[#CC0000] font-black">
                                    Rs. {product.price.toLocaleString()}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[var(--c-3)] mt-0.5">
                                {photos.length} {photos.length === 1 ? "photo" : "photos"} in Product Gallery showcase
                              </p>
                            </div>
                          </div>

                          {/* Quick Add Photos Button for this product */}
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setGalleryTargetProductId(product.id);
                                galleryCardFileInputRef.current?.click();
                              }}
                              className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow cursor-pointer"
                            >
                              <span>➕</span>
                              <span>Upload Multiple Photos</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => startEdit(product)}
                              className="bg-[var(--bg-1)] hover:bg-[var(--bg-3)] border border-[var(--b-1)] text-[var(--c-2)] px-3 py-2 rounded-xl text-xs font-bold transition-all"
                            >
                              ✏️ Edit Details
                            </button>
                          </div>
                        </div>

                        {/* Photos Grid */}
                        {photos.length === 0 ? (
                          <div
                            onClick={() => {
                              setGalleryTargetProductId(product.id);
                              galleryCardFileInputRef.current?.click();
                            }}
                            className="w-full py-8 border-2 border-dashed border-[var(--b-2)] hover:border-[#CC0000] rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors bg-[var(--bg-1)] text-center group"
                          >
                            <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">📷</span>
                            <p className="text-[var(--c-1)] font-bold text-sm">
                              No photos added for {product.name} yet
                            </p>
                            <p className="text-[var(--c-4)] text-xs mt-1">
                              Click here to upload photos (select multiple photos at once)
                            </p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                            {photos.map((photoUrl, pIdx) => {
                              const isCover = product.imageUrl === photoUrl || (!product.imageUrl && pIdx === 0);
                              return (
                                <div
                                  key={pIdx}
                                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 bg-black/40 group transition-all ${
                                    isCover
                                      ? "border-[#CC0000] shadow-md shadow-red-600/30 ring-1 ring-[#CC0000]"
                                      : "border-[var(--b-1)] hover:border-[#555]"
                                  }`}
                                >
                                  <img
                                    src={photoUrl}
                                    alt={`${product.name} photo ${pIdx + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                    loading="lazy"
                                  />

                                  {/* Cover Badge */}
                                  {isCover && (
                                    <div className="absolute top-2 left-2 bg-[#CC0000] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                                      ⭐ Cover
                                    </div>
                                  )}

                                  {/* Hover overlay with actions */}
                                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-2">
                                    {!isCover && (
                                      <button
                                        type="button"
                                        onClick={() => handleSetCoverPhoto(product.id, photoUrl)}
                                        className="bg-yellow-500 hover:bg-yellow-400 text-black text-[11px] font-black px-2.5 py-1 rounded-lg shadow cursor-pointer transition-transform hover:scale-105"
                                      >
                                        ⭐ Make Cover
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => handleDeletePhotoFromProduct(product.id, photoUrl)}
                                      className="bg-red-600 hover:bg-red-500 text-white text-[11px] font-black px-2.5 py-1 rounded-lg shadow cursor-pointer transition-transform hover:scale-105 flex items-center gap-1"
                                    >
                                      <span>🗑️</span>
                                      <span>Delete</span>
                                    </button>
                                  </div>
                                </div>
                              );
                            })}

                            {/* Additional photo tile (+) */}
                            <button
                              type="button"
                              onClick={() => {
                                setGalleryTargetProductId(product.id);
                                galleryCardFileInputRef.current?.click();
                              }}
                              className="aspect-square rounded-2xl border-2 border-dashed border-[var(--b-2)] hover:border-[#CC0000] flex flex-col items-center justify-center cursor-pointer transition-all bg-[var(--bg-1)] hover:bg-[#CC0000]/10 text-[var(--c-3)] hover:text-[#CC0000] group"
                            >
                              <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">➕</span>
                              <span className="text-xs font-bold">Add More</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {/* ─── PRODUCTS MANAGEMENT VIEW ─── */}
        {activeAdminTab === "products" && (
          <>
            {/* Header matching main site spacing */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6" style={{ marginBottom: "50px" }}>
              <div>
                <span className="text-[#CC0000] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase mb-2 inline-block">
                  What We Offer
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--c-1)] tracking-tight leading-tight">
                  Product <span className="gradient-text">Categories</span>
                </h2>
                <div className="w-24 h-1 bg-[#CC0000] rounded-full my-3" />
                <p className="text-[var(--c-2)] text-sm sm:text-base max-w-xl leading-relaxed mt-2 font-normal">
                  Click any category below to filter items, manage products, upload photos, and edit details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddCategoryModal(true)}
                className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-600/30 flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <span>➕</span>
                <span>Add Category</span>
              </button>
            </div>

            {/* ─── DYNAMIC CATEGORY TILES (WITH ADD & DELETE) ─── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6" style={{ marginBottom: "60px" }}>
              {categories.map((cat) => {
                const count = catProducts(cat.name).length;
                const isSelected = selectedCategory === cat.name;

                return (
                  <div
                    key={cat.name}
                    className={`relative p-5 sm:p-6 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all duration-300 min-h-[160px] text-center group cursor-pointer ${
                      isSelected
                        ? "bg-[#141414] border-2 border-[#CC0000] shadow-[0_0_25px_rgba(204,0,0,0.35)] scale-[1.02]"
                        : "bg-[var(--bg-card)] border border-[var(--b-1)] hover:border-[#444] hover:bg-[#181818]"
                    }`}
                    onClick={() => setSelectedCategory(cat.name)}
                  >
                    {/* Delete Category Button (Visible on hover if category has ID) */}
                    {cat.id && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (cat.id) handleDeleteCategory(cat.id, cat.name);
                        }}
                        title={`Delete category "${cat.name}"`}
                        className="absolute top-3 left-3 w-7 h-7 rounded-full bg-red-600/20 hover:bg-red-600 border border-red-600/40 text-red-400 hover:text-white flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
                      >
                        🗑️
                      </button>
                    )}

                    {/* Icon / Photo in Center Container */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110 shadow-sm ${
                        isSelected
                          ? "bg-[#CC0000]/20 border border-[#CC0000]/40"
                          : "bg-[var(--bg-1)] border border-[var(--b-1)]"
                      }`}
                    >
                      {(() => {
                        const photo = getCategoryPhoto(cat);
                        if (photo) {
                          return (
                            <img
                              src={photo}
                              alt={cat.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          );
                        }
                        return <span className="text-3xl">{cat.emoji}</span>;
                      })()}
                    </div>

                    {/* Category Name */}
                    <p
                      className={`text-sm sm:text-base font-bold tracking-wide transition-colors ${
                        isSelected ? "text-[#CC0000]" : "text-[var(--c-1)]"
                      }`}
                    >
                      {cat.name}
                    </p>

                    {/* Count Badge */}
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                        isSelected
                          ? "bg-[#CC0000] text-white"
                          : "bg-[var(--bg-3)] text-[var(--c-3)]"
                      }`}
                    >
                      {count} {count === 1 ? "item" : "items"}
                    </span>

                    {/* Selected Indicator dot */}
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-[#CC0000] shadow-[0_0_8px_#CC0000]" />
                    )}
                  </div>
                );
              })}

              {/* Add New Category Tile (Clickable Dashed Card) */}
              <button
                type="button"
                onClick={() => setShowAddCategoryModal(true)}
                className="p-5 sm:p-6 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all duration-300 min-h-[160px] cursor-pointer text-center border-2 border-dashed border-[#333333] hover:border-[#CC0000] bg-[var(--bg-card)]/50 hover:bg-[#CC0000]/10 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[var(--bg-1)] border border-[var(--b-1)] group-hover:border-[#CC0000] flex items-center justify-center text-2xl transition-transform group-hover:scale-110">
                  ➕
                </div>
                <p className="text-sm sm:text-base font-bold text-[var(--c-2)] group-hover:text-[#CC0000] transition-colors">
                  Add Category
                </p>
                <span className="text-xs text-[var(--c-4)] font-bold">Create New</span>
              </button>
            </div>

            {/* ─── PRODUCTS IN SELECTED CATEGORY ─── */}
            <div className="pt-10 border-t border-[var(--b-1)]">
              <div
                className="flex items-center justify-between pb-4 border-b border-[var(--b-1)]"
                style={{ marginBottom: "40px" }}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#CC0000]/10 border border-[#CC0000]/20 flex items-center justify-center shrink-0 shadow-sm">
                    {(() => {
                      const curCat = categories.find((c) => c.name === selectedCategory);
                      const photo = curCat ? getCategoryPhoto(curCat) : null;
                      if (photo) {
                        return (
                          <img
                            src={photo}
                            alt={selectedCategory}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        );
                      }
                      return <span className="text-2xl">{curCat?.emoji || "🛍️"}</span>;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-[var(--c-1)]">
                      {selectedCategory}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--c-3)] mt-1">
                      {currentCatProducts.length} available product{currentCatProducts.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowAddForm(true);
                    setEditingProduct(null);
                    setForm({ ...emptyForm, category: selectedCategory });
                  }}
                  className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-red-600/30 flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <span>➕</span>
                  <span>Add Item</span>
                </button>
              </div>

              {loading ? (
                <div className="text-center py-24">
                  <div className="w-12 h-12 border-4 border-[#CC0000] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-[var(--c-3)] text-sm tracking-wider uppercase">Loading items...</p>
                </div>
              ) : currentCatProducts.length === 0 ? (
                <div className="text-center py-24 px-6 bg-[var(--bg-card)] border-2 border-dashed border-[var(--b-1)] rounded-3xl max-w-md mx-auto">
                  <p className="text-6xl mb-4">📭</p>
                  <p className="text-[var(--c-1)] font-black text-xl mb-2">No products in {selectedCategory} yet</p>
                  <p className="text-[var(--c-3)] text-sm mb-6">Click below to add your first product with photos</p>
                  <button
                    onClick={() => {
                      setShowAddForm(true);
                      setForm({ ...emptyForm, category: selectedCategory });
                    }}
                    className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    ➕ Add First Item
                  </button>
                </div>
              ) : (
                /* Visual Product Cards with 4-column layout matching public site */
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
                  style={{ marginTop: "20px", marginBottom: "60px" }}
                >
                  {currentCatProducts.map((p) => (
                    <div
                      key={p.id}
                      className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] hover:border-[#CC0000] rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 card-glow group shadow-md hover:shadow-2xl"
                    >
                      <div>
                        {/* 📸 Clean Proportional Image (Strict 4:3 Aspect Ratio) */}
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-[var(--bg-3)] border border-[var(--b-1)] flex items-center justify-center shrink-0">
                          {p.imageUrl ? (
                            <img
                              src={p.imageUrl}
                              alt={p.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center p-4 text-center">
                              <span className="text-5xl mb-2">{p.imageEmoji}</span>
                              <span className="text-xs text-[var(--c-4)] font-bold uppercase">
                                Sigiri Arts
                              </span>
                            </div>
                          )}

                          {/* Top Badges */}
                          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                            <div className="w-8 h-8 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-sm shadow">
                              {p.imageEmoji}
                            </div>
                            {Array.isArray(p.galleryImages) && p.galleryImages.length > 1 && (
                              <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-lg border border-white/20 shadow">
                                📸 {p.galleryImages.length}
                              </span>
                            )}
                          </div>

                          <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                            {p.featured && (
                              <div className="bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                                ⭐
                              </div>
                            )}
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow ${
                                p.inStock ? "bg-green-600 text-white" : "bg-red-600 text-white"
                              }`}
                            >
                              {p.inStock ? "Stock" : "Out"}
                            </span>
                          </div>

                          {/* Hover Overlay: Upload / Change Photos */}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                            <button
                              type="button"
                              onClick={() => {
                                setTargetCardProductId(p.id);
                                directCardFileInputRef.current?.click();
                              }}
                              className="bg-white/95 hover:bg-white text-black px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider shadow-xl flex items-center gap-1.5 hover:scale-105 transition-all cursor-pointer"
                            >
                              <span>📸</span>
                              <span>{p.imageUrl ? "Photos" : "Upload"}</span>
                            </button>
                          </div>
                        </div>

                        {/* Product Title */}
                        <h4 className="text-[var(--c-1)] font-bold text-base sm:text-lg text-center group-hover:text-[#CC0000] transition-colors leading-snug line-clamp-1 mb-2">
                          {p.name}
                        </h4>

                        {/* Product Description */}
                        <p className="text-[var(--c-3)] text-xs leading-relaxed text-center line-clamp-2 px-1 mb-5">
                          {p.description}
                        </p>
                      </div>

                      {/* Card Bottom: Price + Actions */}
                      <div className="pt-4 border-t border-[var(--b-1)] flex flex-col items-center gap-3 mt-auto">
                        <div className="flex flex-col items-center text-center">
                          <p
                            className="text-[#CC0000] font-black text-2xl leading-tight"
                            style={{ fontFamily: "Arial, Helvetica, sans-serif", letterSpacing: "0.02em" }}
                          >
                            {p.price ? `Rs. ${p.price.toLocaleString()}` : <span className="text-[var(--c-3)] text-sm font-semibold">Quote</span>}
                          </p>
                        </div>

                        {/* Action buttons inside card */}
                        <div className="grid grid-cols-2 gap-2 w-full mt-1">
                          <button
                            type="button"
                            onClick={() => startEdit(p)}
                            className="w-full bg-[var(--bg-1)] hover:bg-[#CC0000] text-[var(--c-1)] hover:text-white border border-[var(--b-1)] hover:border-[#CC0000] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                          >
                            <span>✏️</span>
                            <span>Edit</span>
                          </button>

                          {deleteConfirm === p.id ? (
                            <div className="flex gap-1 w-full">
                              <button
                                type="button"
                                onClick={() => handleDelete(p.id)}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 px-2 text-xs font-bold rounded-xl cursor-pointer"
                              >
                                Yes
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteConfirm(null)}
                                className="bg-[var(--bg-1)] border border-[var(--b-1)] text-[var(--c-3)] px-2.5 py-2.5 text-xs rounded-xl cursor-pointer"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setDeleteConfirm(p.id)}
                              className="w-full bg-[var(--bg-1)] hover:bg-red-600 hover:text-white border border-[var(--b-1)] hover:border-red-600 text-[var(--c-3)] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <span>🗑️</span>
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
    </div>
  </div>
);
}
