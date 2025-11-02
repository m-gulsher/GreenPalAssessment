function StatsSection() {
  const stats = [
    { number: '25,000+', label: 'Verified Reviews' },
    { number: '5,000+', label: 'Service Providers' },
    { number: '4.8', label: 'Average Rating' }
  ]

  return (
    <div className="bg-transparent p-0 relative overflow-hidden">
      <div className="flex justify-center items-center gap-8 relative z-[1]">
        {stats.map((stat, index) => (
          <div key={index} className="text-center text-white">
            <div className="text-[36px] font-black mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
              {stat.number}
            </div>
            <div className="text-[15px] font-medium opacity-95 leading-tight">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StatsSection
