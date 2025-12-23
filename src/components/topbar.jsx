export default function Topbar() {
  return (
    <div className="w-[1224px] h-[89px] bg-white text-black border-b flex items-center justify-between px-6 ">
      <input
        placeholder="Try to search Programming courses ....."
        className="w-[420px] px-4 py-2 rounded-full border outline-none"
      />
      <div className="flex items-center gap-4">
        <span className="text-xl ">🔔</span>
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40"
            className="w-9 h-9 rounded-full"
          />

          <p className="font-medium">Eliza Chris</p>
        </div>
      </div>
    </div>
  );
}
