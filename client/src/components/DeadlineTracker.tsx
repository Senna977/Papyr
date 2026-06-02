import { useState, useEffect } from 'react'

interface Deadline {
  id: number;
  title: string;
  due_date: string;
  urgency: string;
  category: string;
  status: string;
  document_name: string;
}

interface DeadlineTrackerProps {
  onBack: () => void;
}

const DeadlineTracker = ({ onBack }: DeadlineTrackerProps) => {
  const [deadlines, setDeadlines] = useState<Deadline[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDeadlines()
  }, [])

  const fetchDeadlines = async () => {
    try {
      const response = await fetch('/api/documents/deadlines')
      if (response.ok) {
        const data = await response.json()
        setDeadlines(data)
      }
    } catch (error) {
      console.error('Error fetching deadlines:', error)
    } finally {
      setLoading(false)
    }
  }

  const getUrgencyColor = (due_date: string) => {
    const days = Math.ceil((new Date(due_date).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
    if (days < 7) return 'bg-amberAlert';
    if (days < 30) return 'bg-greenSeal';
    return 'bg-gray-300';
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'VISA': return 'bg-blue-100 text-blue-700';
      case 'TAXES': return 'bg-green-100 text-green-700';
      case 'ID': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  }

  return (
    <div className="min-h-screen bg-cloudGrey font-sans text-deepInk">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-bold text-deepInk tracking-tight font-display">Papyr</span>
              </div>
              <div className="hidden sm:ml-8 sm:flex sm:space-x-8 h-full">
                <button onClick={onBack} className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-gray-700">Dashboard</button>
                <button className="border-b-2 border-papyrusTeal inline-flex items-center px-1 pt-1 text-sm font-medium text-papyrusTeal">Deadlines</button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <section id="deadlines" class="mb-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-deepInk">Full Compliance Calendar</h2>
            <div className="flex bg-white border border-gray-200 rounded-lg p-1">
              <button className="px-4 py-1 text-sm font-medium bg-gray-100 rounded-md">List View</button>
              <button className="px-4 py-1 text-sm font-medium text-gray-500 hover:text-gray-700">Calendar View</button>
            </div>
          </div>

          <div className="bg-white rounded-papyr shadow-sm border border-gray-100 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Deadline</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Document / Task</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr><td colSpan={5} className="px-6 py-4 text-center text-gray-500">Loading deadlines...</td></tr>
                ) : deadlines.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-4 text-center text-gray-500">No deadlines found.</td></tr>
                ) : (
                  deadlines.map((deadline) => (
                    <tr key={deadline.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-3 ${getUrgencyColor(deadline.due_date)}`}></div>
                          <span className="text-sm font-semibold text-deepInk">
                            {new Date(deadline.due_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 font-medium">{deadline.title}</div>
                        <div className="text-xs text-gray-500">{deadline.document_name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-[10px] font-bold rounded-full uppercase ${getCategoryBadge(deadline.category)}`}>
                          {deadline.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-xs font-semibold ${deadline.status === 'pending' ? 'text-amber-600' : 'text-greenSeal'}`}>
                          {deadline.status === 'pending' ? 'Missing Info' : 'Done'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-papyrusTeal hover:text-opacity-80">Details &rarr;</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

export default DeadlineTracker
