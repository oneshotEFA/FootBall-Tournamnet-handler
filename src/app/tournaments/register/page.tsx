"use client";

import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
export default function TeamRegister() {
  const [teamName, setTeamName] = useState("");
  const [description, setDescription] = useState("");
  const _id = "tossId";
  const [members, setMembers] = useState([{ id: 1, playerName: "", role: "" }]);

  const addMember = () => {
    setMembers([...members, { id: Date.now(), playerName: "", role: "" }]);
  };

  const removeMember = (id: number) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  const updateMember = (
    id: number,
    field: "playerName" | "role",
    value: string
  ) => {
    setMembers(
      members.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    toast.loading("Registering Team Info...", { id: _id });
    try {
      const checkRes = await fetch(
        `/api/team/check?TeamName=${encodeURIComponent(teamName)}`
      );
      const { exists } = await checkRes.json();

      if (exists) {
        toast.error("Team name already exists! Please choose another name.", {
          id: _id,
        });
        return;
      }

      const playerResponses = await Promise.all(
        members.map(async (member) => {
          const res = await fetch("/api/player", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              data: { playerName: member.playerName, role: member.role },
            }),
          });
          const result = await res.json();
          if (!res.ok) {
            toast.error(`Register Failed, Server Error: ${result.error}`, {
              id: _id,
            });
            throw new Error(result.error || "Failed to create player");
          }

          return result.data.id;
        })
      );

      const teamRes = await fetch("/api/team/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            TeamName: teamName,
            teamDescription: description,
            players: playerResponses,
          },
        }),
      });

      const teamResult = await teamRes.json();
      if (!teamRes.ok) {
        toast.error("Register Failed, Server Error", { id: _id });
        throw new Error(teamResult.error || "Failed to create team");
      }
      toast.success("Register successfully now contact us in Telegram!", {
        id: _id,
      });
      setTeamName("");
      setDescription("");
      setMembers([{ id: 1, playerName: "", role: "" }]);
    } catch (err) {
      console.error(err);
      toast.error("Register Failed, Please Try again", { id: _id });
    }
  };

  return (
    <div className="min-h-screen  py-30 px-6">
      <Toaster position="bottom-center" />
      <div className="max-w-3xl mx-auto  shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-200 mb-6">
          Register Your Team
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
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

          <div>
            <h2 className="text-lg font-semibold mb-2">Team Members</h2>
            {members.map((member) => (
              <div key={member.id} className="flex gap-4 items-center mb-3">
                <input
                  type="text"
                  placeholder="Member Name"
                  value={member.playerName}
                  onChange={(e) =>
                    updateMember(member.id, "playerName", e.target.value)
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
