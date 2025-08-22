"use client";

import { useState } from "react";

export default function TeamRegister() {
  const [teamName, setTeamName] = useState("");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState<string | null>(null);
  const [members, setMembers] = useState([{ id: 1, name: "", role: "" }]);

  // Handle Logo Upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogo(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Add new member
  const addMember = () => {
    setMembers([...members, { id: Date.now(), name: "", role: "" }]);
  };

  // Remove member
  const removeMember = (id: number) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  // Update member info
  const updateMember = (id: number, field: "name" | "role", value: string) => {
    setMembers(
      members.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  // Handle Submit (mock)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      teamName,
      description,
      logo,
      members,
    });
    alert("Team Registered Successfully! 🚀");
  };

  return (
    <div className="min-h-screen  py-30 px-6">
      <div className="max-w-3xl mx-auto  shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-200 mb-6">
          Register Your Team
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Team Name */}
          <div>
            <label className="block text-sm font-medium text-gray-200">
              Team Name
            </label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-200">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Logo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-200">
              Team Logo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="mt-2"
            />
            {logo && (
              <div className="mt-3">
                <img
                  src={logo}
                  alt="Team Logo"
                  className="h-20 w-20 object-cover rounded-full border"
                />
              </div>
            )}
          </div>

          {/* Members */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Team Members</h2>
            {members.map((member) => (
              <div key={member.id} className="flex gap-4 items-center mb-3">
                <input
                  type="text"
                  placeholder="Member Name"
                  value={member.name}
                  onChange={(e) =>
                    updateMember(member.id, "name", e.target.value)
                  }
                  className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Role"
                  value={member.role}
                  onChange={(e) =>
                    updateMember(member.id, "role", e.target.value)
                  }
                  className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeMember(member.id)}
                  className="text-red-500 hover:text-red-700 font-bold"
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addMember}
              className="mt-2 px-4 py-2 bg-gray-900 rounded-lg hover:bg-gray-600"
            >
              + Add Member
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Register Team
          </button>
        </form>
      </div>
    </div>
  );
}
