export default function InvestorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="border border-green-200 rounded-lg">
      <div className="bg-green-50 p-3 border-b border-green-200">
        <h2 className="font-semibold text-green-800">Investor Section</h2>
      </div>
      {children}
    </div>
  )
}