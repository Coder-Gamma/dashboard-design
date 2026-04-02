export default function CapacityCard() {
  return (
    <section className="rounded-2xl border border-[#ebedf4] bg-[#f7f8fc] px-6 py-10 text-center">
      <h3 className="text-[28px] font-bold text-[#1f2430]">Overall Capacity</h3>

      <div className="mx-auto my-10 grid h-48 w-48 place-items-center rounded-full bg-[conic-gradient(#3827c9_270deg,#dfe3ee_0deg)] p-2.5">
        <div className="grid h-full w-full place-items-center rounded-full bg-[#f7f8fc]">
          <div>
            <p className="text-[37px] font-bold leading-none text-[#1f2430]">
              75%
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a1a8bc]">
              Utilized
            </p>
          </div>
        </div>
      </div>

      <p className="mx-auto max-w-55 text-[13px] leading-5 text-[#7e8499]">
        You have space for 2 more high-priority projects this month.
      </p>
    </section>
  );
}
