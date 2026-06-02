import { useState, useEffect } from 'react'

interface KeyTerm {
  term: string;
  definition: string;
}

interface ChecklistItem {
  text: string;
  completed: boolean;
}

interface DocumentDetails {
  id: number;
  filename: string;
  status: string;
  uploaded_at: string;
  explanation: {
    plain_language_summary: string;
    key_terms: KeyTerm[];
  } | null;
  checklist: {
    title: string;
    items: ChecklistItem[];
  } | null;
}

interface DocumentExplanationProps {
  documentId: number;
  onBack: () => void;
}

const DocumentExplanation = ({ documentId, onBack }: DocumentExplanationProps) => {
  const [doc, setDoc] = useState<DocumentDetails | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDocumentDetails()
  }, [documentId])

  const fetchDocumentDetails = async () => {
    try {
      const response = await fetch(`/api/documents/${documentId}`)
      if (response.ok) {
        const data = await response.json()
        setDoc(data)
      }
    } catch (error) {
      console.error('Error fetching document details:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-cloudGrey">
        <div className="text-deepInk font-medium animate-pulse">Loading analysis...</div>
      </div>
    )
  }

  if (!doc) {
    return (
      <div className="p-8 bg-cloudGrey min-h-screen text-center">
        <p className="text-red-500 mb-4">Document not found.</p>
        <button onClick={onBack} className="text-papyrusTeal font-medium">Back to Dashboard</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cloudGrey font-sans text-deepInk pb-20">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-bold text-deepInk tracking-tight font-display">Papyr</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button onClick={onBack} className="text-papyrusTeal mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            </button>
            <h2 className="text-2xl font-bold text-deepInk">Document Explanation</h2>
          </div>
          <div className="flex space-x-2">
            <span className="bg-greenSeal bg-opacity-10 text-greenSeal text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Identified: Official Notice</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-gray-200 rounded-papyr overflow-hidden shadow-lg bg-white">
          {/* Original Document Mock View */}
          <div className="bg-gray-100 p-8 border-r border-gray-200 min-h-[600px] overflow-y-auto hidden md:block">
            <div className="bg-white shadow-sm p-10 min-h-[800px] text-[10px] text-gray-800 leading-relaxed font-serif relative">
              <div className="text-center mb-8 border-b pb-4">
                <h4 className="font-bold text-sm">Stadtverwaltung Musterstadt</h4>
                <p>Amt für öffentliche Ordnung</p>
              </div>
              <p className="mb-4 font-bold">Betreff: {doc.filename}</p>
              <p className="mb-4">Sehr geehrter Nutzer,</p>
              <p className="mb-4 text-justify">nach Prüfung Ihrer Unterlagen teilen wir Ihnen mit, dass weitere Nachweise erforderlich sind...</p>
              <div className="absolute top-1/4 right-10 w-32 h-10 bg-yellow-100 bg-opacity-50 border-l-2 border-yellow-400 p-1 text-[8px]">Highlighted Term</div>
            </div>
          </div>

          {/* Plain Language Explanation */}
          <div className="p-8 flex flex-col">
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Plain Language Summary</h3>
              <p className="text-xl font-medium text-deepInk">
                {doc.explanation?.plain_language_summary || "Analyzing your document..."}
              </p>
            </div>

            <div className="space-y-6 mb-10">
              <div className="flex items-start">
                <div className="bg-papyrusTeal bg-opacity-10 p-2 rounded-lg mr-4 mt-1">
                  <svg className="w-5 h-5 text-papyrusTeal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-deepInk">What this document is</h4>
                  <p className="text-sm text-gray-600">A formal request regarding your application or status update.</p>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Required Actions</h3>
              <ul className="space-y-3">
                {doc.checklist?.items.map((item, idx) => (
                  <li key={idx} className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 border-2 border-papyrusTeal rounded mr-3" checked={item.completed} readOnly />
                    <span className="text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expert Tips / Context */}
            <div className="bg-blue-50 p-4 rounded-lg mb-10 border-l-4 border-blue-400">
              <h4 className="text-sm font-bold text-blue-800 mb-1">💡 Papyr Pro-Tip</h4>
              <p className="text-xs text-blue-700 leading-relaxed">
                Remember that submitting your documents before the deadline often grants you a "Fiktionswirkung," which keeps your current status valid while you wait for a decision.
              </p>
            </div>

            <div className="mt-auto pt-6 border-t border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-400">Detected Language</p>
                <p className="text-sm font-medium">German (Formal)</p>
              </div>
              <button className="bg-papyrusTeal text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition">
                Add to Tracker
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DocumentExplanation
