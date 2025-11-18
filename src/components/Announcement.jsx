import React from "react";

export default function Announcement() {
  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 py-2">
          <span className="bg-gray-100 text-grey-1 text-xs font-medium px-2 py-1 rounded-full">
            Announcement
          </span>
          <span className="text-grey-1 font-medium text-sm">
            We are happy to announce that we raised $2 Million in Seed Funding
          </span>
        </div>
      </div>
    </div>
  );
}
