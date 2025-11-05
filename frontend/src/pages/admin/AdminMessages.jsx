import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMessageSquare, FiSearch, FiFilter, FiEye, FiSend, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import AdminNavbar from '../../components/layout/AdminNavbar';

const AdminMessages = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState(''); // '', 'new', 'read', 'replied'
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('adminDarkMode') === 'true';
  });

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [replyModalOpen, setReplyModalOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser || storedUser.role !== 'admin') {
      navigate('/admin/login', { replace: true });
      return;
    }
    fetchMessages();
  }, []);

  useEffect(() => {
    localStorage.setItem('adminDarkMode', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/contact');
      setMessages(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching messages:', error);
      toast.error(error?.response?.data?.message || 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const filtered = messages.filter((m) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      m.name?.toLowerCase().includes(q) ||
      m.email?.toLowerCase().includes(q) ||
      m.subject?.toLowerCase().includes(q);
    const matchesStatus = statusFilter === '' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);

  const paginate = (page) => setCurrentPage(page);

  const openViewModal = async (msg) => {
    try {
      const { data } = await api.get(`/contact/${msg.id}`);
      setSelectedMessage(data);
      setViewModalOpen(true);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to open message');
    }
  };

  const openReplyModal = (msg) => {
    setSelectedMessage(msg);
    setReplyText(msg.reply || '');
    setReplyModalOpen(true);
  };

  const sendReply = async () => {
    if (!selectedMessage) return;
    try {
      const { data } = await api.put(`/contact/${selectedMessage.id}/reply`, { reply: replyText });
      toast.success(data?.message || 'Reply sent successfully');
      // Update local state
      setMessages((prev) => prev.map((m) => (m.id === selectedMessage.id ? { ...m, status: 'replied', reply: replyText } : m)));
      setReplyModalOpen(false);
      setSelectedMessage(null);
      setReplyText('');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to send reply');
    }
  };

  const deleteMessage = async (msg) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await api.delete(`/contact/${msg.id}`);
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      toast.success('Message deleted');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete message');
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100'}`}>
      <AdminNavbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <div className="container mx-auto px-4 py-8">
        <h1 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Manage Messages
        </h1>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
          <div className="relative w-full md:w-1/3">
            <input
              type="text"
              placeholder="Search by name, email, or subject"
              className={`w-full pl-10 pr-4 py-2 rounded-lg ${darkMode ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-800 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <FiSearch className="absolute left-3 top-3 text-gray-500" />
          </div>

          <div className="relative w-full md:w-1/4">
            <select
              className={`w-full pl-10 pr-4 py-2 rounded-lg ${darkMode ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-800 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
            </select>
            <FiFilter className="absolute left-3 top-3 text-gray-500" />
          </div>
        </div>

        {/* Messages Table */}
        {loading ? (
          <div className="flex justify-center items-center h-64"><LoadingSpinner /></div>
        ) : filtered.length === 0 ? (
          <div className={`text-center p-8 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
            <p className="text-xl">No messages found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className={`min-w-full rounded-lg overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Subject</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentItems.map((m) => (
                    <tr key={m.id} className={darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{m.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{m.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{m.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{m.subject}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{new Date(m.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          m.status === 'replied' ? 'bg-green-100 text-green-800' : ''
                        } ${m.status === 'read' ? 'bg-blue-100 text-blue-800' : ''} ${m.status === 'new' ? 'bg-yellow-100 text-yellow-800' : ''}`}>
                          {m.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => openViewModal(m)}
                            className={`${darkMode ? 'text-blue-300 hover:text-blue-200' : 'text-blue-600 hover:text-blue-800'} flex items-center`}
                            title="View"
                          >
                            <FiEye className="mr-1" /> View
                          </button>
                          <button
                            onClick={() => openReplyModal(m)}
                            className={`${darkMode ? 'text-green-300 hover:text-green-200' : 'text-green-600 hover:text-green-800'} flex items-center`}
                            title="Reply"
                          >
                            <FiSend className="mr-1" /> Reply
                          </button>
                          <button
                            onClick={() => deleteMessage(m)}
                            className={`${darkMode ? 'text-red-300 hover:text-red-200' : 'text-red-600 hover:text-red-800'} flex items-center`}
                            title="Delete"
                          >
                            <FiTrash2 className="mr-1" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex justify-between items-center">
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Showing {indexOfFirst + 1}-{Math.min(indexOfLast, filtered.length)} of {filtered.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => paginate(Math.max(1, currentPage - 1))}
                  className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                  disabled={currentPage === 1}
                >
                  Prev
                </button>
                <span className={`px-3 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Page {currentPage}</span>
                <button
                  onClick={() => paginate(currentPage + 1)}
                  className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                  disabled={indexOfLast >= filtered.length}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* View Modal */}
      {viewModalOpen && selectedMessage && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center ${darkMode ? 'bg-black bg-opacity-60' : 'bg-gray-900 bg-opacity-40'}`}>
          <div className={`w-full max-w-2xl rounded-lg p-6 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
            <h2 className="text-xl font-semibold mb-4">Message Details</h2>
            <div className="space-y-2">
              <p><strong>Name:</strong> {selectedMessage.name}</p>
              <p><strong>Email:</strong> {selectedMessage.email}</p>
              <p><strong>Subject:</strong> {selectedMessage.subject}</p>
              <p><strong>Status:</strong> {selectedMessage.status}</p>
              <div>
                <p className="font-semibold mb-1">Message</p>
                <div className={`p-3 rounded ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>{selectedMessage.message}</div>
              </div>
              {selectedMessage.reply && (
                <div>
                  <p className="font-semibold mb-1">Reply</p>
                  <div className={`p-3 rounded ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>{selectedMessage.reply}</div>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setViewModalOpen(false)}
                className={`px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {replyModalOpen && selectedMessage && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center ${darkMode ? 'bg-black bg-opacity-60' : 'bg-gray-900 bg-opacity-40'}`}>
          <div className={`w-full max-w-lg rounded-lg p-6 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
            <h2 className="text-xl font-semibold mb-4">Reply to Message</h2>
            <div className="mb-4">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Your Reply</label>
              <textarea
                rows={5}
                className={`w-full px-3 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-100 text-gray-800 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply here..."
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setReplyModalOpen(false)}
                className={`px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
              >
                Cancel
              </button>
              <button
                onClick={sendReply}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Send Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;