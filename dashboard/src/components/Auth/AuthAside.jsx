export default function AuthAside({ Paragraph, Span }) {
  return (
    <div className="hidden md:flex flex-col justify-between bg-[#1C77F3] p-8 text-white w-90 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-10 h-72 w-72 rounded-full bg-linear-to-r from-[#FFBE85] to-[#FA7C0B]" />

      <div className="absolute top-0 -left-24 h-56 w-56 rounded-full bg-linear-to-t from-[#FFA94D] to-[#F97316]" />
      {/* <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-linear-to-r from-[#FFBE85] to-[#FA7C0B]" /> */}
      <div className="absolute bottom-10 right-10 h-20 w-20 rounded-full bg-linear-to-r from-[#FFBE85] to-[#FA7C0B]" />

      <div className="absolute bottom-10 z-10 ">
        <h3 className="text-lg font-semibold">{Paragraph}</h3>
        <p className="mt-1 text-sm opacity-90">
          {Span}
        </p>
      </div>
    </div>
  );
}
