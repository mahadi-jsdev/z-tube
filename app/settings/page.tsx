"use client";

import { useState } from "react";
import { Bell, Palette, Globe, Lock } from "lucide-react";

export default function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(true); // Assuming dark mode is default
  const [language, setLanguage] = useState("en");

  return (
    <div className="p-6 overflow-y-auto max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-white">Settings</h1>

      <div className="space-y-8">
        {/* General Settings */}
        <section className="bg-[var(--surface-color)] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-white flex items-center gap-3">
            <Palette size={24} /> General
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="darkModeToggle" className="text-white text-lg">Dark Mode</label>
              <button
                id="darkModeToggle"
                onClick={() => setDarkMode(!darkMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 focus:ring-offset-[var(--surface-color)] ${
                  darkMode ? "bg-[var(--primary-color)]" : "bg-gray-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    darkMode ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <label htmlFor="languageSelect" className="text-white text-lg">Language</label>
              <select
                id="languageSelect"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="rounded-md border-gray-700 bg-gray-800 p-2 text-white focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </div>
        </section>

        {/* Notifications Settings */}
        <section className="bg-[var(--surface-color)] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-white flex items-center gap-3">
            <Bell size={24} /> Notifications
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="notificationsToggle" className="text-white text-lg">Enable Notifications</label>
              <button
                id="notificationsToggle"
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 focus:ring-offset-[var(--surface-color)] ${
                  notificationsEnabled ? "bg-[var(--primary-color)]" : "bg-gray-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notificationsEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <p className="text-sm text-gray-400">
              Receive updates on new videos, comments, and channel activity.
            </p>
          </div>
        </section>

        {/* Privacy Settings */}
        <section className="bg-[var(--surface-color)] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-white flex items-center gap-3">
            <Lock size={24} /> Privacy
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="privateWatchHistory" className="text-white text-lg">Keep watch history private</label>
              <button
                id="privateWatchHistory"
                onClick={() => alert("This would toggle watch history privacy")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 focus:ring-offset-[var(--surface-color)] bg-gray-600`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1`}
                />
              </button>
            </div>
            <p className="text-sm text-gray-400">
              Your watch history will not be used to personalize recommendations.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}