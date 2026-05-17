export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer circle */}
        <circle cx="28" cy="28" r="27" stroke="#0B214A" strokeWidth="2" fill="white"/>
        
        {/* Inner circle */}
        <circle cx="28" cy="28" r="24" stroke="#0B214A" strokeWidth="1.5" fill="white"/>
        
        {/* Cross */}
        <rect x="26" y="16" width="4" height="24" rx="1" fill="#0B214A"/>
        <rect x="18" y="26" width="20" height="4" rx="1" fill="#0B214A"/>
        
        {/* Open book */}
        <path
          d="M16 32 C16 32, 20 30, 28 30 C36 30, 40 32, 40 32 L40 40 C40 40, 36 38, 28 38 C20 38, 16 40, 16 40 Z"
          stroke="#0B214A"
          strokeWidth="1.5"
          fill="none"
        />
        <line x1="28" y1="30" x2="28" y2="40" stroke="#0B214A" strokeWidth="1.5"/>
        
        {/* Subtle palm leaf accent */}
        <path
          d="M28 12 Q30 10, 32 12 M28 12 Q26 10, 24 12"
          stroke="#0B214A"
          strokeWidth="1"
          fill="none"
        />
        
        {/* Outer text would go here in a real design */}
      </svg>
      <div className="flex flex-col">
        <span className="text-[#0B214A] font-bold text-lg leading-tight">Florida Conference</span>
        <span className="text-gray-600 text-sm leading-tight">Lay Organization</span>
      </div>
    </div>
  );
}