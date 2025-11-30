"use client";

import React, { useState, useEffect } from "react";
import { Banner, BannerResponseDTO, BannerEditResponseDTO } from "@/models/dto/banner.dto";
import API from "@/services/api/handler/api";
import PopupView from "./popup-view";
import EditPopupView from "./edit-popup-view";
import ConfirmPopupView from "./confirm-popup-view";
import CreatePopupView from "./create-popup-view";

type BannerType = "NORMAL" | "SLIDE" | "FULLSCREEN" | "POPUP" | "All";

const BANNER_TYPES: { value: BannerType; label: string }[] = [
  { value: "All", label: "All" },
  { value: "NORMAL", label: "Normal" },
  { value: "SLIDE", label: "Slide" },
  { value: "FULLSCREEN", label: "Fullscreen" },
  { value: "POPUP", label: "Popup" },
];

export default function BannerManagementPage() {
  const [activeTab, setActiveTab] = useState<BannerType>("All");
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<Banner | null>(null);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [deletingBanner, setDeletingBanner] = useState<Banner | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [removeTypeBanner, setRemoveTypeBanner] = useState<Banner | null>(null);
  const [removeTypeLoading, setRemoveTypeLoading] = useState(false);
  const [showCreatePopup, setShowCreatePopup] = useState(false);

  const fetchBanners = async (type: BannerType) => {
    try {
      setLoading(true);
      setError(null);
      
      let response: { data?: BannerResponseDTO; error?: string };
      
      if (type === "All") {
        response = await API.get<BannerResponseDTO>("/banner/getAllBanners");
      } else {
        response = await API.get<BannerResponseDTO>(`/banner/getByType/${type}`);
      }
      
      if (response.error) {
        setError(response.error);
        return;
      }

      if (response.data && response.data.success && response.data.banner) {
        const sortedBanners = response.data.banner.sort((a, b) => {
          const nameComparison = a.bannerName.localeCompare(b.bannerName);
          if (nameComparison !== 0) {
            return nameComparison;
          }
          return a.bannerId.localeCompare(b.bannerId);
        });
        setBanners(sortedBanners);
      } else {
        setError("Failed to load banners");
      }
    } catch (err) {
      setError("Network error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners(activeTab);
  }, [activeTab]);

  const getImageUrl = (bannerId: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${bannerId}`;
  };

  const handleTabChange = (type: BannerType) => {
    if (activeTab !== type) {
      setActiveTab(type);
      setBanners([]);
    } else {
      // Reload the same tab
      fetchBanners(type);
    }
  };

  const handleEditBanner = (banner: Banner) => {
    setEditingBanner(banner);
  };

  const handleSaveBanner = (updatedBanner: Banner) => {
    setBanners(prevBanners => 
      prevBanners.map(b => 
        b.bannerId === updatedBanner.bannerId ? updatedBanner : b
      )
    );
  };

  const handleReloadCurrentTab = () => {
    fetchBanners(activeTab);
  };

  const handleDeleteBanner = (banner: Banner) => {
    setDeletingBanner(banner);
  };

  const handleConfirmDelete = async () => {
    if (!deletingBanner) return;
    
    setDeleteLoading(true);
    try {
      const response = await API.post<BannerEditResponseDTO>(`/banner/delete/${deletingBanner.bannerId}`);
      
      if (response.error) {
        console.error("Delete failed:", response.error);
        return;
      }

      if (response.data && response.data.success) {
        // Remove banner from current list
        setBanners(prevBanners => 
          prevBanners.filter(b => b.bannerId !== deletingBanner.bannerId)
        );
        // Also reload to ensure sync with server
        handleReloadCurrentTab();
      }
    } catch (err) {
      console.error("Network error during delete:", err);
    } finally {
      setDeleteLoading(false);
      setDeletingBanner(null);
    }
  };

  const handleCancelDelete = () => {
    setDeletingBanner(null);
  };

  const handleRemoveType = (banner: Banner) => {
    setRemoveTypeBanner(banner);
  };

  const handleConfirmRemoveType = async () => {
    if (!removeTypeBanner) return;
    
    setRemoveTypeLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("bannerId", removeTypeBanner.bannerId);
      formDataToSend.append("banner.bannerType", "NORMAL");

      const response = await API.post<BannerEditResponseDTO>("/banner/update", formDataToSend);
      
      if (response.error) {
        console.error("Remove type failed:", response.error);
        return;
      }

      if (response.data && response.data.success) {
        // Update banner type in current list
        setBanners(prevBanners => 
          prevBanners.map(b => 
            b.bannerId === removeTypeBanner.bannerId 
              ? { ...b, bannerType: "NORMAL" } 
              : b
          )
        );
        // Reload to ensure sync with server
        handleReloadCurrentTab();
      }
    } catch (err) {
      console.error("Network error during remove type:", err);
    } finally {
      setRemoveTypeLoading(false);
      setRemoveTypeBanner(null);
    }
  };

  const handleCancelRemoveType = () => {
    setRemoveTypeBanner(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => window.location.reload()}
              title="Click to reload page"
              className="text-left"
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-2 cursor-pointer">
                Banner Management
              </h1>
              <p className="text-gray-600">Manage banners by type</p>
            </button>
            <button
              type="button"
              onClick={() => setShowCreatePopup(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 hover:scale-105 transition-all duration-200 font-medium shadow-md hover:shadow-lg hover:cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Create Banner</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {BANNER_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => handleTabChange(type.value)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 hover:scale-105 hover:cursor-pointer ${
                    activeTab === type.value
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-400"
                  }`}
                >
                  {type.label}
                  {banners.length > 0 && activeTab === type.value && (
                    <span className="ml-2 bg-blue-100 text-blue-600 py-0.5 px-2 rounded-full text-xs">
                      {banners.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6">
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600">Loading banners...</span>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error loading banners</h3>
                    <div className="mt-2 text-sm text-red-700">{error}</div>
                  </div>
                </div>
              </div>
            )}

            {!loading && !error && banners.length === 0 && (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No banners found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  No banners of type "{activeTab}" are currently available.
                </p>
              </div>
            )}

            {!loading && !error && banners.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  {activeTab === "All" ? "All Banners" : `${activeTab} Banners`} ({banners.length})
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {banners.map((banner, index) => (
                    <div 
                      key={banner.bannerId} 
                      className={`bg-gray-50 rounded-lg overflow-hidden border transition-all duration-300 ${
                        (activeTab === "FULLSCREEN" || activeTab === "POPUP") && index === 0
                          ? "border-gray-200 shadow-lg ring-6 ring-red-200"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="aspect-video bg-gray-100 relative">
                        <button
                          type="button"
                          className={`w-full h-full ${
                            banner.bannerPath === "EMPTY" ? "cursor-not-allowed" : "cursor-pointer"
                          }`}
                          onClick={() => banner.bannerPath !== "EMPTY" && setSelectedImage(banner)}
                          disabled={banner.bannerPath === "EMPTY"}
                        >
                          {banner.bannerPath === "EMPTY" ? (
                            <div className="w-full h-full flex items-center justify-center bg-gray-200">
                              <div className="text-center text-gray-500">
                                <svg className="mx-auto h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p className="text-sm font-medium">No Image</p>
                              </div>
                            </div>
                          ) : (
                            <img
                              src={getImageUrl(banner.bannerPath)}
                              alt={banner.bannerName}
                              className="w-full h-full object-cover hover:opacity-90 hover:scale-105 transition-all duration-200"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "/placeholder-banner.png";
                              }}
                            />
                          )}
                        </button>
                        <div className="absolute top-2 right-2 flex items-center space-x-1 pointer-events-none">
                          <span className="bg-white/90 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                            {banner.bannerType}
                          </span>
                        </div>
                        <div className="absolute top-2 right-2 flex items-center space-x-1">
                          <span className="bg-white/90 text-gray-700 px-2 py-1 rounded text-xs font-medium pointer-events-none">
                            {banner.bannerType}
                          </span>
                          {banner.bannerLink && banner.bannerLink !== "EMPTY" && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                let url = banner.bannerLink;
                                if (!url.startsWith('http://') && !url.startsWith('https://')) {
                                  url = `https://${url}`;
                                }
                                window.open(url, '_blank');
                              }}
                              className="bg-blue-400 hover:bg-blue-600 hover:scale-110 text-white p-1 rounded text-xs font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                              title={`Open link: ${banner.bannerLink}`}
                            >
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </button>
                          )}
                          {(activeTab === "SLIDE" || activeTab === "FULLSCREEN" || activeTab === "POPUP") && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveType(banner);
                              }}
                              disabled={removeTypeLoading}
                              className="bg-red-400 hover:bg-red-600 hover:scale-110 disabled:bg-red-400 disabled:hover:scale-100 text-white p-1 rounded text-xs font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                              title={`Remove ${banner.bannerType} type`}
                            >
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-medium text-gray-900 truncate" title={banner.bannerName}>
                          {banner.bannerName}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">ID: {banner.bannerId}</p>
                        <div className="mt-3 flex space-x-2">
                          <button 
                            type="button" 
                            onClick={() => handleEditBanner(banner)}
                            className="flex-1 bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md hover:cursor-pointer"
                          >
                            Edit
                          </button>
                          <button 
                            type="button" 
                            onClick={() => handleDeleteBanner(banner)}
                            disabled={deleteLoading}
                            className="flex-1 bg-red-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-red-700 hover:scale-105 disabled:bg-red-400 disabled:hover:scale-100 transition-all duration-200 shadow-sm hover:shadow-md hover:cursor-pointer"
                          >
                            {deleteLoading && deletingBanner?.bannerId === banner.bannerId ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Image Popup */}
      {selectedImage && (
        <PopupView
          banner={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
      
      {/* Edit Popup */}
      {editingBanner && (
        <EditPopupView
          banner={editingBanner}
          onClose={() => setEditingBanner(null)}
          onSave={handleSaveBanner}
          onReload={handleReloadCurrentTab}
        />
      )}
      
      {/* Delete Confirmation Popup */}
      {deletingBanner && (
        <ConfirmPopupView
          title="Delete Banner"
          message={`Are you sure you want to delete "${deletingBanner.bannerName}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          confirmButtonStyle="danger"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
      
      {/* Remove Type Confirmation Popup */}
      {removeTypeBanner && (
        <ConfirmPopupView
          title="Remove Type"
          message={`Are you sure you want to remove the ${removeTypeBanner.bannerType} type from "${removeTypeBanner.bannerName}"? It will be changed to NORMAL type.`}
          confirmText="Remove Type"
          cancelText="Cancel"
          confirmButtonStyle="danger"
          onConfirm={handleConfirmRemoveType}
          onCancel={handleCancelRemoveType}
        />
      )}
      
      {/* Create Popup */}
      {showCreatePopup && (
        <CreatePopupView
          onClose={() => setShowCreatePopup(false)}
          onSuccess={handleReloadCurrentTab}
        />
      )}
    </div>
  );
}