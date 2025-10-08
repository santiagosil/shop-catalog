export const CartPromoCode = () => {
  return (
    <section className="flex flex-col gap-2 rounded-lg bg-slate-50 p-4">
      <p className="font-semibold">Have a promo code?</p>
      <div className="flex gap-2">
        <input
          className="w-full rounded-lg border border-gray-200 bg-white px-2 py-1 focus:outline-none"
          placeholder="Enter promo code"
          type="text"
        />
        <button className="rounded-lg bg-black px-4 py-1 text-sm text-white">Apply</button>
      </div>
    </section>
  );
};
