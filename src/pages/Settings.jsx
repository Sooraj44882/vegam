import { useState } from "react";

function Settings({ userName, setUserName }) {
  const [nameInput, setNameInput] = useState(userName);
  const [saved, setSaved] = useState(false);

  function handleSave(e) {
    e.preventDefault();
    setUserName(nameInput.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="min-w-0 flex-1 p-5 md:p-8">
      <h2 className="text-3xl font-bold">Settings</h2>
      <p className="mt-2 text-neutral-400">
        Manage your profile.
      </p>

      <section className="mt-6 max-w-lg rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <h3 className="text-xl font-bold">Profile</h3>
        <p className="mt-1 text-sm text-neutral-400">
          Set your display name for Vegam.
        </p>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="display-name"
              className="mb-2 block text-sm text-neutral-300"
            >
              Your Name
            </label>
            <input
              id="display-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950 p-3 outline-none focus:border-red-400"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-lg bg-red-400 px-5 py-2 font-medium text-black transition hover:bg-red-300"
            >
              Save
            </button>

            {saved && (
              <span className="text-sm text-green-400">Saved!</span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}

export default Settings;