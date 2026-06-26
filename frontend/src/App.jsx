import { useEffect, useState, useRef } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function App() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: ""
  });

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ sender: 'ai', text: 'Hi! I am your HealthCare Plus assistant. How can I help you book or manage appointments today?' }]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendChatMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user', text: chatInput };
    setMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    try {
      const history = messages.slice(1).map(m => [m.sender === 'user' ? 'human' : 'ai', m.text]);
      
      const res = await axios.post(`${API}/chat`, {
        message: chatInput,
        chatHistory: history
      });

      setMessages(prev => [...prev, { sender: 'ai', text: res.data.response }]);
      loadAppointments(); // Refresh table in case AI modified data
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'ai', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const loadAppointments = async () => {
    try {
      const res = await axios.get(`${API}/appointments`);
      setAppointments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        await axios.put(`${API}/appointments/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post(`${API}/appointments`, form);
      }

      setForm({
        patientName: "",
        doctorName: "",
        appointmentDate: "",
        appointmentTime: ""
      });

      await loadAppointments();
    } catch (error) {
      if (error.response && error.response.status === 400) {
        alert(error.response.data.error);
      } else {
        console.log(error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      patientName: item.patientName,
      doctorName: item.doctorName,
      appointmentDate: item.appointmentDate,
      appointmentTime: item.appointmentTime
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?")) return;
    try {
      await axios.delete(`${API}/appointments/${id}`);
      await loadAppointments();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-slate-50 flex flex-col items-center justify-center p-8">
      <div className="flex flex-col gap-8 w-full max-w-4xl">
        <div className="text-center mb-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2 tracking-tight">
            HealthCare Plus
          </h1>
          <p className="text-slate-400 text-lg">
            Book your next medical appointment seamlessly
          </p>
        </div>

        <div className="bg-slate-800/70 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
          <form onSubmit={submitHandler} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-400">Patient Name</label>
              <input
                required
                placeholder="e.g. John Doe"
                value={form.patientName}
                onChange={(e) =>
                  setForm({
                    ...form,
                    patientName: e.target.value
                  })
                }
                className="p-3.5 bg-slate-900/60 border border-white/10 rounded-lg text-slate-50 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:bg-slate-900/80 outline-none transition-all placeholder:text-slate-400/40"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-400">Doctor Name</label>
              <input
                required
                placeholder="e.g. Dr. Smith"
                value={form.doctorName}
                onChange={(e) =>
                  setForm({
                    ...form,
                    doctorName: e.target.value
                  })
                }
                className="p-3.5 bg-slate-900/60 border border-white/10 rounded-lg text-slate-50 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:bg-slate-900/80 outline-none transition-all placeholder:text-slate-400/40"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-400">Date</label>
              <input
                required
                type="date"
                value={form.appointmentDate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    appointmentDate: e.target.value
                  })
                }
                className="p-3.5 bg-slate-900/60 border border-white/10 rounded-lg text-slate-50 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:bg-slate-900/80 outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-400">Time</label>
              <input
                required
                type="time"
                value={form.appointmentTime}
                onChange={(e) =>
                  setForm({
                    ...form,
                    appointmentTime: e.target.value
                  })
                }
                className="p-3.5 bg-slate-900/60 border border-white/10 rounded-lg text-slate-50 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:bg-slate-900/80 outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2 mt-4">
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-br from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white border-none rounded-lg p-4 text-base font-semibold cursor-pointer transition-all shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2),0_2px_4px_-1px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 hover:shadow-[0_10px_15px_-3px_rgba(99,102,241,0.4),0_4px_6px_-2px_rgba(99,102,241,0.2)] active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (editingId ? "Updating..." : "Booking...") : (editingId ? "Update Appointment" : "Confirm Appointment")}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm({
                        patientName: "",
                        doctorName: "",
                        appointmentDate: "",
                        appointmentTime: ""
                      });
                    }}
                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white border-none rounded-lg p-4 text-base font-semibold cursor-pointer transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        <div className="bg-slate-800/70 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-slate-50">Recent Appointments</h2>
          </div>
          
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/30">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="p-5 bg-slate-900/60 font-semibold text-slate-400 text-sm uppercase tracking-wider border-b border-white/10">Patient</th>
                  <th className="p-5 bg-slate-900/60 font-semibold text-slate-400 text-sm uppercase tracking-wider border-b border-white/10">Doctor</th>
                  <th className="p-5 bg-slate-900/60 font-semibold text-slate-400 text-sm uppercase tracking-wider border-b border-white/10">Date</th>
                  <th className="p-5 bg-slate-900/60 font-semibold text-slate-400 text-sm uppercase tracking-wider border-b border-white/10">Time</th>
                  <th className="p-5 bg-slate-900/60 font-semibold text-slate-400 text-sm uppercase tracking-wider border-b border-white/10 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center p-16 text-slate-400 italic">
                      No appointments found. Book one above!
                    </td>
                  </tr>
                ) : (
                  appointments.map((item) => (
                    <tr key={item.id} className="transition-colors hover:bg-white/5">
                      <td className="p-5 border-b border-white/10">{item.patientName}</td>
                      <td className="p-5 border-b border-white/10">{item.doctorName}</td>
                      <td className="p-5 border-b border-white/10">{item.appointmentDate}</td>
                      <td className="p-5 border-b border-white/10">{item.appointmentTime}</td>
                      <td className="p-5 border-b border-white/10 text-right space-x-3">
                        <button onClick={() => handleEdit(item)} className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Edit</button>
                        <button onClick={() => handleDelete(item.id)} className="text-rose-400 hover:text-rose-300 font-medium transition-colors">Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Floating Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {isChatOpen && (
          <div className="bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-2xl w-[350px] md:w-[400px] h-[500px] mb-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7),inset_0_0_0_1px_rgba(255,255,255,0.1)] flex flex-col overflow-hidden transition-all duration-300">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-600/80 to-purple-600/80 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-lg shadow-inner">
                  🤖
                </div>
                <h3 className="font-semibold text-white">AI Assistant</h3>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-white/70 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
              >
                ✕
              </button>
            </div>
            
            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3 text-sm whitespace-pre-wrap ${
                    msg.sender === 'user' 
                    ? 'bg-indigo-500 text-white rounded-br-sm shadow-md' 
                    : 'bg-slate-700/80 text-slate-100 rounded-bl-sm border border-white/5 shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-700/80 text-slate-100 rounded-2xl rounded-bl-sm border border-white/5 p-3 flex gap-1 items-center shadow-sm">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '-0.3s'}}></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '-0.15s'}}></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Footer */}
            <div className="p-4 bg-slate-900/80 border-t border-white/10">
              <form onSubmit={sendChatMessage} className="flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask me anything..." 
                  className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-500"
                />
                <button 
                  type="submit"
                  disabled={!chatInput.trim() || isTyping}
                  className="bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl px-4 py-2 transition-colors shadow-md flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Zm6.787-8.201L1.591 6.602l4.339 2.76 7.494-7.493Z"/>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        )}
        
        {/* Toggle Button */}
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`w-14 h-14 rounded-full shadow-[0_10px_25px_-5px_rgba(99,102,241,0.6),0_8px_10px_-6px_rgba(99,102,241,0.5)] flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${
            isChatOpen 
            ? 'bg-slate-700 hover:bg-slate-600 text-slate-300 border border-white/10' 
            : 'bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white'
          }`}
        >
          {isChatOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
              <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6-.097 1.016-.417 2.13-.771 2.966-.079.186.074.394.273.362 2.256-.37 3.597-.938 4.18-1.234A9.06 9.06 0 0 0 8 15z"/>
            </svg>
          )}
        </button>
      </div>

    </div>
  );
}

export default App;