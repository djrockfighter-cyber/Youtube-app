import { Flag, AlertCircle, Info, ChevronRight, Clock } from "lucide-react";

export default function ReportHistoryView() {
  const mockReports = [
    { id: 1, type: "Spam or misleading", status: "Under review", date: "Mar 25, 2026", video: "How to get rich quick in 5 minutes" },
    { id: 2, type: "Hateful or abusive content", status: "Resolved", date: "Feb 12, 2026", video: "Unboxing the new iPhone 18 Pro Max" },
  ];

  return (
    <div className="p-8 max-w-[900px] mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-700">
          <Flag size={24} />
        </div>
        <h1 className="text-3xl font-bold">Report history</h1>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 mb-12 flex gap-6 items-start">
        <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
          <Info size={24} />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-blue-900">How reporting works</h3>
          <p className="text-blue-800 leading-relaxed">
            Any content that you report is reviewed by TubeClone staff 24 hours a day, seven days a week to determine whether it violates Community Guidelines. Accounts are penalized for Community Guidelines violations, and serious or repeated violations can lead to account termination.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          Your reports <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">{mockReports.length}</span>
        </h2>
        
        {mockReports.length > 0 ? (
          <div className="space-y-3">
            {mockReports.map((report) => (
              <div 
                key={report.id}
                className="group flex items-center justify-between p-6 bg-white border border-gray-100 rounded-2xl hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <Flag size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{report.type}</h4>
                    <p className="text-sm text-gray-500 mb-2">Video: <span className="text-blue-600 italic">"{report.video}"</span></p>
                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
                      <span className="flex items-center gap-1 text-gray-400">
                        <Clock size={12} /> {report.date}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full ${
                        report.status === "Resolved" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                      }`}>
                        {report.status}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="text-gray-300 group-hover:text-black transition-colors" size={20} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-300 mb-6">
              <AlertCircle size={48} />
            </div>
            <h2 className="text-xl font-bold mb-2">You haven't reported anything yet</h2>
            <p className="text-gray-500 max-w-md">
              Reports that you make about content on TubeClone will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
