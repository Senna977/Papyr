import { useState, useEffect } from 'react'

interface Document {
  id: number;
  filename: string;
  status: string;
  uploaded_at: string;
}

interface Deadline {
  id: number;
  title: string;
  due_date: string;
  document_name: string;
}

interface DashboardProps {
  onViewDocument: (id: number) => void;
  onViewDeadlines: () => void;
}

const Dashboard = ({ onViewDocument, onViewDeadlines }: DashboardProps) => {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [documents, setDocuments] = useState<Document[]>([])
  const [deadlines, setDeadlines] = useState<Deadline[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [docsRes, deadlinesRes] = await Promise.all([
        fetch('/api/documents'),
        fetch('/api/documents/deadlines')
      ])
      
      if (docsRes.ok) {
        const docsData = await docsRes.json()
        setDocuments(docsData)
      }
      
      if (deadlinesRes.ok) {
        const deadlinesData = await deadlinesRes.json()
        setDeadlines(deadlinesData)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)
    
    const formData = new FormData()
    formData.append('document', file)

    try {
      const response = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const result = await response.json()
        setFile(null)
        // Refresh list
        fetchData()
        
        // Trigger mock processing
        handleProcess(result.documentId)
      } else {
        alert('Upload failed')
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleProcess = async (id: number) => {
    try {
      await fetch(`/api/documents/${id}/process`, { method: 'POST' })
      fetchData()
    } catch (error) {
      console.error('Processing error:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'bg-papyrusTeal';
      case 'processing': return 'bg-amberAlert animate-pulse';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-cloudGrey font-sans text-deepInk">
      {/* Sidebar / Navigation */}
      <nav className="fixed left-0 top-0 h-full w-64 bg-deepInk text-white p-6 hidden md:block">
        <h1 className="text-2xl font-display font-bold mb-10 text-papyrusTeal">Papyr</h1>
        <ul className="space-y-4">
          <li className="font-medium text-papyrusTeal cursor-pointer">Dashboard</li>
          <li className="font-medium text-gray-400 hover:text-white cursor-pointer transition">My Documents</li>
          <li 
            className="font-medium text-gray-400 hover:text-white cursor-pointer transition"
            onClick={onViewDeadlines}
          >
            Deadlines
          </li>
          <li className="font-medium text-gray-400 hover:text-white cursor-pointer transition">Settings</li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="md:ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold">Welcome back, User</h2>
            <p className="text-gray-500">Here's what's happening with your paperwork.</p>
          </div>
          <div className="h-10 w-10 bg-papyrusTeal rounded-full flex items-center justify-center text-white font-bold">U</div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Upload & Active Docs */}
          <div className="lg:col-span-2 space-y-8">
            {/* Document Upload Section */}
            <section className="bg-white p-6 rounded-papyr shadow-sm border border-gray-100">
              <h3 className="text-xl font-display font-semibold mb-4">Quick Upload</h3>
              <div className="border-2 border-dashed border-gray-200 rounded-papyr p-8 text-center hover:border-papyrusTeal transition cursor-pointer group">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="mb-4 text-gray-400 group-hover:text-papyrusTeal transition">
                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium">{file ? file.name : 'Drop documents here or click to browse'}</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, JPG, PNG (Max 10MB)</p>
                </label>
              </div>
              {file && (
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="mt-4 w-full bg-papyrusTeal text-white py-2 rounded-lg font-medium hover:bg-opacity-90 transition disabled:bg-gray-300"
                >
                  {uploading ? 'Uploading...' : 'Process with Papyr AI'}
                </button>
              )}
            </section>

            {/* Active Documents Section */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-display font-semibold">Active Documents</h3>
                <button className="text-papyrusTeal text-sm font-medium hover:underline">View all</button>
              </div>
              {loading ? (
                <p className="text-gray-500">Loading documents...</p>
              ) : documents.length === 0 ? (
                <div className="bg-white p-10 rounded-papyr shadow-sm border border-gray-100 text-center">
                  <p className="text-gray-400">No documents yet. Upload one to get started!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {documents.map(doc => (
                    <div key={doc.id} className="bg-white p-6 rounded-papyr shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-semibold text-lg truncate pr-2" title={doc.filename}>{doc.filename}</h4>
                        <span className="bg-amberAlert bg-opacity-20 text-orange-700 text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap">
                          {doc.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center text-xs text-gray-500 mb-4">
                        <span className={`inline-block w-2 h-2 rounded-full mr-2 ${getStatusColor(doc.status)}`}></span>
                        {doc.status === 'done' ? 'Ready' : doc.status === 'processing' ? 'AI Analyzing...' : 'Uploaded'}
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full mb-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${doc.status === 'done' ? 'bg-papyrusTeal w-full' : doc.status === 'processing' ? 'bg-amberAlert w-1/2' : 'bg-gray-300 w-1/4'}`}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">{formatDate(doc.uploaded_at)}</span>
                        {doc.status === 'done' && (
                          <button 
                            onClick={() => onViewDocument(doc.id)}
                            className="text-papyrusTeal text-sm font-medium hover:translate-x-1 transition-transform"
                          >
                            View Results &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Deadlines & Actions */}
          <div className="space-y-8">
            {/* Upcoming Deadlines */}
            <section className="bg-white p-6 rounded-papyr shadow-sm border border-gray-100">
              <h3 className="text-xl font-display font-semibold mb-6">Upcoming Deadlines</h3>
              <div className="space-y-4">
                {deadlines.length === 0 ? (
                  <p className="text-sm text-gray-400">No upcoming deadlines.</p>
                ) : (
                  deadlines.map(deadline => (
                    <div key={deadline.id} className="flex items-center p-3 hover:bg-cloudGrey rounded-lg transition border border-transparent hover:border-gray-100">
                      <div className="bg-amberAlert bg-opacity-10 p-2 rounded-lg mr-4 text-amberAlert">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{deadline.title}</p>
                        <p className="text-xs text-gray-500">{formatDate(deadline.due_date)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <button className="mt-6 w-full py-2 border border-gray-200 text-gray-500 rounded-lg text-sm font-medium hover:bg-cloudGrey transition">
                Manage Calendar
              </button>
            </section>

            {/* Quick Actions */}
            <section className="bg-deepInk p-6 rounded-papyr shadow-sm text-white">
              <h3 className="text-xl font-display font-semibold mb-4 text-papyrusTeal">Quick Actions</h3>
              <div className="grid grid-cols-1 gap-2">
                <button className="text-left py-3 px-4 rounded-lg hover:bg-white hover:bg-opacity-10 transition text-sm flex items-center">
                  <svg className="w-4 h-4 mr-3 text-papyrusTeal" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                  New Checklist
                </button>
                <button className="text-left py-3 px-4 rounded-lg hover:bg-white hover:bg-opacity-10 transition text-sm flex items-center">
                  <svg className="w-4 h-4 mr-3 text-papyrusTeal" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Browse Forms
                </button>
                <button className="text-left py-3 px-4 rounded-lg hover:bg-white hover:bg-opacity-10 transition text-sm flex items-center">
                  <svg className="w-4 h-4 mr-3 text-papyrusTeal" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Help Center
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
