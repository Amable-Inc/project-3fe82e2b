export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
      <main className="flex flex-col items-center gap-8">
        <h1 className="text-4xl font-bold text-blue-900">Here's Your Duck!</h1>
        <div className="transform transition-transform hover:scale-110">
          <svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Duck body */}
            <ellipse cx="100" cy="120" rx="60" ry="50" fill="#FFD700" />
            
            {/* Duck head */}
            <circle cx="85" cy="70" r="35" fill="#FFD700" />
            
            {/* Duck beak */}
            <ellipse cx="55" cy="70" rx="20" ry="12" fill="#FF8C00" />
            
            {/* Duck eye */}
            <circle cx="90" cy="65" r="5" fill="#000000" />
            <circle cx="92" cy="63" r="2" fill="#FFFFFF" />
            
            {/* Duck wing */}
            <ellipse cx="120" cy="120" rx="25" ry="35" fill="#FFC700" transform="rotate(-20 120 120)" />
            
            {/* Duck feet */}
            <ellipse cx="85" cy="165" rx="12" ry="8" fill="#FF8C00" />
            <ellipse cx="115" cy="165" rx="12" ry="8" fill="#FF8C00" />
            
            {/* Duck feet details */}
            <path d="M 75 165 L 70 172 M 85 165 L 85 172 M 95 165 L 100 172" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
            <path d="M 105 165 L 100 172 M 115 165 L 115 172 M 125 165 L 130 172" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-lg text-blue-800 font-medium">Quack! 🦆</p>
      </main>
    </div>
  );
}
