import { useState } from 'react'

interface Objection {
  id: string
  objection: string
  responses: string[]
  category: string
  timesUsed: number
}


const initialObjections: Objection[] = [
  {
    id: '1',
    objection: "It's too expensive",
    responses: [
      "I hear you — let me ask, what's your budget for a good night's sleep? Most people spend $X on things that don't matter as much as how they feel in the morning.",
      "This mattress pays for itself in 3 years — fewer doctor visits, more energy, better productivity.",
    ],
    category: 'Price',
    timesUsed: 0
  },
  {
    id: '2',
    objection: 'I want to think about it',
    responses: [
      "Totally fair. What specifically do you want to think about?",
      "Take 5 minutes — let's see if this is even the right fit. No pressure.",
    ],
    category: 'Hesitation',
    timesUsed: 0
  },
  {
    id: '3',
    objection: 'I need to talk to my spouse',
    responses: [
      "Smart — this is a big decision. What questions do you want to answer for them?",
      "Call them now, I'll wait. Best decisions happen when both partners are aligned.",
    ],
    category: 'Hesitation',
    timesUsed: 0
  },
  {
    id: '4',
    objection: 'Let me sleep on it',
    responses: [
      "That's exactly what we're here for — lay down for 5 minutes. Your body will tell you.",
    ],
    category: 'Hesitation',
    timesUsed: 0
  },
  {
    id: '5',
    objection: "I found it cheaper online",
    responses: [
      "Great find — what's the brand? Usually those are older models or floor models. We have the newest versions with full warranty.",
    ],
    category: 'Price',
    timesUsed: 0
  },
  {
    id: '6',
    objection: "I don't know what type I need",
    responses: [
      "That's what I'm here for — 5 questions, I'll guide you to your perfect match.",
    ],
    category: 'Knowledge',
    timesUsed: 0
  },
]

const closerLines = [
  { name: 'The Three-Close', script: "On a scale of 1-10, how does this feel right now? → What would make it a 10? → Let's get you to a 10." },
  { name: 'The Commitment Close', script: "If this feels right, can you take it home today?" },
  { name: 'The Urgency Close', script: "These typically sell out this time of year — want me to hold it for 24 hours?" },
]

function App() {
  const [objections, setObjections] = useState<Objection[]>(initialObjections)
  const [selectedObjection, setSelectedObjection] = useState<Objection | null>(null)
  const [showClosers, setShowClosers] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [notes, setNotes] = useState('')
  const [showNoteModal, setShowNoteModal] = useState(false)

  const filteredObjections = objections.filter(o => {
    const matchesSearch = o.objection.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.responses.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = categoryFilter === 'all' || o.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const categories = [...new Set(objections.map(o => o.category))]

  const handleObjectionClick = (obj: Objection) => {
    setSelectedObjection(obj)
    setObjections(prev => prev.map(o => 
      o.id === obj.id ? { ...o, timesUsed: o.timesUsed + 1 } : o
    ))
  }

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Price': return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'Hesitation': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'Knowledge': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🛏️ Sales Objection Handler</h1>
          <p className="text-slate-400">Handle objections. Close more deals. Become #1.</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800/50 rounded-xl p-4 text-center border border-slate-700">
            <div className="text-3xl font-bold text-emerald-400">{objections.reduce((a, o) => a + o.timesUsed, 0)}</div>
            <div className="text-slate-400 text-sm">Objections Handled Today</div>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 text-center border border-slate-700">
            <div className="text-3xl font-bold text-blue-400">{closerLines.length}</div>
            <div className="text-slate-400 text-sm">Closing Lines</div>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 text-center border border-slate-700">
            <div className="text-3xl font-bold text-purple-400">{objections.length}</div>
            <div className="text-slate-400 text-sm">Objections in Library</div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search objections..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button
            onClick={() => setShowClosers(!showClosers)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              showClosers 
                ? 'bg-purple-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            🎯 Closers
          </button>
        </div>

        {/* Closers Panel */}
        {showClosers && (
          <div className="mb-6 bg-gradient-to-r from-purple-900/50 to-indigo-900/50 rounded-2xl p-6 border border-purple-500/30">
            <h2 className="text-xl font-bold text-white mb-4">🎯 Closing Lines</h2>
            <div className="space-y-4">
              {closerLines.map((closer, idx) => (
                <div key={idx} className="bg-slate-800/80 rounded-xl p-4 border border-slate-600">
                  <div className="font-semibold text-purple-400 mb-2">{closer.name}</div>
                  <div className="text-slate-200">{closer.script}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Objections Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {filteredObjections.map(obj => (
            <button
              key={obj.id}
              onClick={() => handleObjectionClick(obj)}
              className={`bg-slate-800/50 rounded-xl p-5 text-left border transition-all hover:scale-[1.02] ${
                selectedObjection?.id === obj.id 
                  ? 'border-blue-500 bg-blue-900/20' 
                  : 'border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(obj.category)}`}>
                  {obj.category}
                </span>
                <span className="text-slate-500 text-sm">#{obj.timesUsed} used</span>
              </div>
              <div className="text-white font-semibold text-lg">{obj.objection}</div>
              <div className="text-slate-400 text-sm mt-2">{obj.responses.length} responses ready</div>
            </button>
          ))}
        </div>

        {/* Response Modal */}
        {selectedObjection && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(selectedObjection.category)}`}>
                      {selectedObjection.category}
                    </span>
                    <h2 className="text-2xl font-bold text-white mt-3">{selectedObjection.objection}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedObjection(null)}
                    className="text-slate-400 hover:text-white text-2xl"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4 mb-6">
                  <h3 className="text-slate-400 font-medium">Recommended Responses:</h3>
                  {selectedObjection.responses.map((response, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        navigator.clipboard.writeText(response)
                      }}
                      className="bg-slate-700/50 rounded-xl p-4 border border-slate-600 cursor-pointer hover:bg-slate-700 hover:border-blue-500 transition-all group"
                    >
                      <div className="flex justify-between items-start">
                        <p className="text-white">{response}</p>
                        <span className="text-slate-500 group-hover:text-blue-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                          📋 Copy
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setShowNoteModal(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-xl transition-all"
                >
                  📝 Log This Encounter
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notes Modal */}
        {showNoteModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-[60]">
            <div className="bg-slate-800 rounded-2xl max-w-lg w-full p-6">
              <h3 className="text-xl font-bold text-white mb-4">Log Encounter</h3>
              <textarea
                placeholder="What happened? What worked? What would you do differently?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 h-32 resize-none"
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => {
                    setShowNoteModal(false)
                    setSelectedObjection(null)
                    setNotes('')
                  }}
                  className="flex-1 bg-slate-600 hover:bg-slate-500 text-white font-semibold py-3 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert('Encounter logged! Keep tracking your wins.')
                    setShowNoteModal(false)
                    setSelectedObjection(null)
                    setNotes('')
                  }}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-xl transition-all"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-slate-500 text-sm">
          <p>Tap any objection → Copy best response → Close the deal!</p>
        </div>
      </div>
    </div>
  )
}

export default App
