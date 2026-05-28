export default function ProfileError() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-red-50 border border-red-200 text-red-500 px-6 py-4 rounded-2xl">
        Failed to load profile
      </div>
    </div>
  );
}